import { Button } from './Button.jsx';

export const Skeleton = ({ className = '' }) => (
  <div aria-hidden="true" className={`animate-pulse rounded bg-foreground/10 ${className}`} />
);

/** Announces loading once while skeletons stand in for the content. */
export const Loading = ({ label, children }) => (
  <div role="status" aria-busy="true">
    <span className="sr-only">{label}</span>
    {children}
  </div>
);

/** A shelf with one leaning book: the store's picture for "nothing here". */
export function EmptyShelf() {
  return (
    <div aria-hidden="true" className="mx-auto w-64">
      <div className="flex h-28 items-end pl-24">
        <div className="cloth-0 h-24 w-7 rounded-sm bg-cloth" />
        <div className="cloth-5 -ml-0.5 h-20 w-6 origin-bottom-left translate-x-1 rotate-[18deg] rounded-sm bg-cloth" />
      </div>
      <div className="shelf-board" />
    </div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="px-4 py-12 text-center">
      <EmptyShelf />
      <h2 className="mt-8 text-2xl font-extrabold">{title}</h2>
      {children && <p className="mx-auto mt-2 max-w-md text-lg text-muted">{children}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert" className="rounded-lg border border-danger/50 bg-surface p-6 text-center">
      <p className="text-lg font-medium">{error.message}</p>
      {onRetry && <Button variant="secondary" className="mt-4" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
