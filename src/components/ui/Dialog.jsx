import { useEffect, useId, useRef } from 'react';
import { Button } from './Button.jsx';

/**
 * Built on the native modal <dialog>: the browser traps focus, closes on Escape,
 * makes the page behind inert and returns focus to the opener. Mount it to open it.
 */
export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
      className="w-[calc(100%-2rem)] max-w-md rounded-lg border border-border bg-raised p-0 text-foreground backdrop:bg-black/60"
    >
      <div className="p-6">
        <h2 id={titleId} className="text-2xl font-extrabold leading-tight">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function ConfirmDialog({ title, children, confirmLabel, cancelLabel = 'Go back', loading, onConfirm, onClose }) {
  return (
    <Dialog title={title} onClose={onClose}>
      <p className="mt-2 text-lg text-muted">{children}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>{cancelLabel}</Button>
        <Button variant="danger" loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Dialog>
  );
}
