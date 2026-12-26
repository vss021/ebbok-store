import { Logo } from './Logo.jsx';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[auto_1fr] md:gap-16 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4">© 2024 Vijay Singh. All rights reserved.</p>
          <a href="mailto:vijay@gmail.com" className="inline-flex min-h-11 items-center font-medium text-link underline underline-offset-4">
            vijay@gmail.com
          </a>
        </div>
        <p className="max-w-prose text-muted md:justify-self-end">
          This project, including all source code, assets, and documentation, is the copyrighted property of Vijay
          Singh. Unauthorized copying, modification, distribution, or use of this project, in whole or in part, is
          strictly prohibited without prior written consent.
        </p>
      </div>
    </footer>
  );
}
