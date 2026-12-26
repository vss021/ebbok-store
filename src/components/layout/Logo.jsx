/** The EBookStore mark (public/logo.png) redrawn as a vector so it stays sharp when small. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="h-10 w-10 shrink-0">
        <circle cx="32" cy="32" r="31" fill="rgb(var(--accent))" />
        <path d="M8 45c8-3 17-2 24 4 7-6 16-7 24-4l-7-9 2-20c-7-2-14 0-19 6-5-6-12-8-19-6l2 20z" fill="rgb(var(--accent-ink))" />
        <path d="M17 19c5-1 10 1 13 6v18c-4-3-9-5-14-4zM47 19c-5-1-10 1-13 6v18c4-3 9-5 14-4z" fill="#fff" />
      </svg>
      <span>EBook<span className="text-link">Store</span></span>
    </span>
  );
}
