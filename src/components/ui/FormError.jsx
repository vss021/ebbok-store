export const FormError = ({ children }) =>
  children ? <p role="alert" className="rounded-md border border-danger px-3 py-2 font-medium text-danger">{children}</p> : null;
