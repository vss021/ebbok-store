const VARIANTS = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-strong',
  secondary: 'border border-control bg-surface text-foreground hover:border-foreground hover:bg-raised',
  ghost: 'text-foreground hover:bg-foreground/10',
  danger: 'border border-danger text-danger hover:bg-danger hover:text-background',
};

/** Shared by Button and by links that look like buttons. */
export const buttonClass = (variant = 'primary', className = '') =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2 text-base font-extrabold leading-tight transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`;
