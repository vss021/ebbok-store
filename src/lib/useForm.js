import { useEffect, useRef, useState } from 'react';

/**
 * Small form state: values, inline errors, and focus on the first invalid field.
 * `validate` returns { field: message }. `submit` may throw an ApiError with fieldErrors.
 */
export function useForm({ initial, validate, submit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (Object.keys(errors).length) formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const onChange = ({ target: { name, value } }) => setValues((current) => ({ ...current, [name]: value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    const problems = Object.fromEntries(Object.entries(validate(values)).filter(([, message]) => message));
    setErrors(problems);
    setFormError('');
    if (Object.keys(problems).length) return;
    setSubmitting(true);
    try {
      await submit(values);
    } catch (error) {
      const fieldErrors = Object.fromEntries(
        Object.entries(error.fieldErrors ?? {}).filter(([name]) => name in initial),
      );
      if (Object.keys(fieldErrors).length) setErrors(fieldErrors);
      else setFormError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    values,
    formError,
    submitting,
    reset: () => setValues(initial),
    formProps: { ref: formRef, onSubmit, noValidate: true },
    field: (name) => ({ name, value: values[name], onChange, error: errors[name] }),
  };
}
