import shop from '../../assets/shop-illustration.webp';
import { PageHeader } from '../ui/PageHeader.jsx';

export function AuthPanel({ title, children }) {
  return (
    <div className="mx-auto grid max-w-5xl items-start gap-12 px-4 py-10 sm:px-6 md:grid-cols-2 lg:gap-16 lg:py-16">
      <img src={shop} alt="" width="640" height="640" className="hidden w-full rounded-lg md:sticky md:top-24 md:block" />
      <div className="mx-auto w-full max-w-md">
        <PageHeader title={title} />
        {children}
      </div>
    </div>
  );
}
