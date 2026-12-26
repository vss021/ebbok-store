import { Button } from '../components/ui/Button.jsx';
import { Field } from '../components/ui/Field.jsx';
import { FormError } from '../components/ui/FormError.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useChangePassword, useSaveAddress, useSession } from '../features/auth/useSession.js';
import { useForm } from '../lib/useForm.js';
import * as check from '../lib/validators.js';

const Section = ({ title, children }) => (
  <section className="border-t border-border py-8">
    <h2 className="mb-5 text-2xl font-extrabold">{title}</h2>
    {children}
  </section>
);

function AddressForm({ address }) {
  const saveAddress = useSaveAddress();
  const form = useForm({
    initial: { address },
    validate: (values) => ({ address: check.address(values.address) }),
    submit: (values) => saveAddress.mutateAsync(values.address),
  });
  return (
    <form {...form.formProps} className="space-y-5">
      <FormError>{form.formError}</FormError>
      <Field as="textarea" label="Address" rows={3} required maxLength={300} autoComplete="street-address" {...form.field('address')} />
      <Button type="submit" loading={form.submitting}>Save address</Button>
    </form>
  );
}

function PasswordForm({ userName }) {
  const changePassword = useChangePassword();
  const form = useForm({
    initial: { currentPassword: '', newPassword: '' },
    validate: (values) => ({
      currentPassword: check.required('Current password')(values.currentPassword),
      newPassword: check.newPassword(values.newPassword),
    }),
    submit: async (values) => {
      await changePassword.mutateAsync(values);
      form.reset();
    },
  });
  return (
    <form {...form.formProps} className="space-y-5">
      <FormError>{form.formError}</FormError>
      <input type="text" name="username" autoComplete="username" value={userName} readOnly hidden />
      <Field label="Current password" type="password" autoComplete="current-password" required {...form.field('currentPassword')} />
      <Field label="New password" type="password" autoComplete="new-password" required hint="At least 8 characters. Your other devices will be signed out." {...form.field('newPassword')} />
      <Button type="submit" loading={form.submitting}>Change password</Button>
    </form>
  );
}

export default function SettingsPage() {
  const { data: user } = useSession();
  if (!user) return null;
  const details = [['Username', user.userName], ['Email', user.email], ['Role', user.role === 'admin' ? 'Store admin' : 'Reader']];
  return (
    <div className="max-w-2xl">
      <PageHeader title="Settings" />
      <Section title="Your account">
        <dl className="grid gap-x-6 text-lg sm:gap-y-2 sm:grid-cols-[8rem_1fr]">
          {details.map(([term, value]) => (
            <div key={term} className="contents">
              <dt className="text-muted">{term}</dt>
              <dd className="mb-2 font-medium [overflow-wrap:anywhere] sm:mb-0">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Delivery address"><AddressForm address={user.address} /></Section>
      <Section title="Password"><PasswordForm userName={user.userName} /></Section>
    </div>
  );
}
