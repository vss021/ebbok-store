import { Link, useLocation } from 'react-router-dom';
import { AuthPanel } from '../components/layout/AuthPanel.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Field } from '../components/ui/Field.jsx';
import { FormError } from '../components/ui/FormError.jsx';
import { useLogIn } from '../features/auth/useSession.js';
import { useForm } from '../lib/useForm.js';
import { required } from '../lib/validators.js';

export default function LoginPage() {
  const { state } = useLocation();
  const logIn = useLogIn();
  const form = useForm({
    initial: { userName: state?.userName ?? '', password: '' },
    validate: ({ userName, password }) => ({
      userName: required('Username')(userName),
      password: required('Password')(password),
    }),
    submit: (values) => logIn.mutateAsync(values),
  });

  return (
    <AuthPanel title="Sign in">
      {state?.userName && !form.formError && (
        <p role="status" className="mb-5 rounded-md border border-success px-3 py-2 font-medium text-success">
          Your account is ready. Sign in to start.
        </p>
      )}
      <form {...form.formProps} className="space-y-5">
        <FormError>{form.formError}</FormError>
        <Field label="Username" autoComplete="username" required {...form.field('userName')} />
        <Field label="Password" type="password" autoComplete="current-password" required {...form.field('password')} />
        <Button type="submit" loading={form.submitting} className="w-full">Sign in</Button>
      </form>
      <p className="mt-6 text-lg">
        New here?{' '}
        <Link to="/sign-up" state={{ from: state?.from }} className="inline-flex min-h-11 items-center font-medium text-link underline underline-offset-4">Create an account</Link>
      </p>
    </AuthPanel>
  );
}
