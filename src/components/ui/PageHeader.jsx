import { useTitle } from '../../lib/useTitle.js';

export function PageHeader({ title, children }) {
  useTitle(title);
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
      {children && <p className="mt-2 max-w-2xl text-lg text-muted">{children}</p>}
    </header>
  );
}
