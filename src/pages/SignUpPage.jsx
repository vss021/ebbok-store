import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthPanel } from '../components/layout/AuthPanel.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Field } from '../components/ui/Field.jsx';
import { FormError } from '../components/ui/FormError.jsx';
import { useSignUp } from '../features/auth/useSession.js';
import { useForm } from '../lib/useForm.js';
import * as check from '../lib/validators.js';

export default function SignUpPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const signUp = useSignUp();
  const form = useForm({
    initial: { userName: '', email: '', password: '', address: '' },
    validate: (values) => ({
      userName: check.userName(values.userName),
      email: check.email(values.email),
      password: check.newPassword(values.password),
      address: check.address(values.address),
    }),
    submit: async (values) => {
      const { data } = await signUp.mutateAsync(values);
      navigate('/login', { state: { userName: data.userName, from: state?.from } });
    },
  });

  return (
    <AuthPanel title="Create an account">
      <form {...form.formProps} className="space-y-5">
        <FormError>{form.formError}</FormError>
        <Field label="Username" autoComplete="username" required maxLength={30} {...form.field('userName')} />
        <Field label="Email" type="email" autoComplete="email" required {...form.field('email')} />
        <Field label="Password" type="password" autoComplete="new-password" required hint="At least 8 characters" {...form.field('password')} />
        <Field as="textarea" label="Delivery address" autoComplete="street-address" rows={3} required maxLength={300} {...form.field('address')} />
        <Button type="submit" loading={form.submitting} className="w-full">Create account</Button>
      </form>
      <p className="mt-6 text-lg">
        Already have an account?{' '}
        <Link to="/login" state={{ from: state?.from }} className="inline-flex min-h-11 items-center font-medium text-link underline underline-offset-4">Sign in</Link>
      </p>
    </AuthPanel>
  );
}
