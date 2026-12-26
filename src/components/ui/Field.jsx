import { useId } from 'react';

const CONTROL =
  'mt-1 block w-full rounded-md border bg-raised px-3 py-2 text-base text-foreground placeholder:text-muted disabled:bg-surface disabled:text-muted';

/** A labelled input, textarea or select with a hint and an inline error. */
export function Field({ as: Control = 'input', label, hint, error, hideLabel = false, className = '', ...props }) {
  const id = useId();
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ');
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'text-base font-medium'}>
        {label}
      </label>
      <Control
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={`${CONTROL} ${Control === 'textarea' ? '' : 'h-11'} ${error ? 'border-danger' : 'border-control'}`}
        {...props}
      />
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}
