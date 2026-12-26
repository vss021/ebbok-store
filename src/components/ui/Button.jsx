import { ImSpinner2 } from 'react-icons/im';
import { buttonClass } from './buttonClass.js';

export function Button({ variant, loading = false, disabled, className, children, type = 'button', ...props }) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(variant, className)}
      {...props}
    >
      {loading && <ImSpinner2 aria-hidden="true" className="animate-spin" />}
      {children}
    </button>
  );
}
