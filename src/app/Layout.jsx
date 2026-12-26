import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router-dom';
import { Footer } from '../components/layout/Footer.jsx';
import { Header } from '../components/layout/Header.jsx';

/** Moves focus to the new page, so keyboard and screen reader users are not left on the old link. */
function useFocusOnNavigation(ref) {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    ref.current?.focus({ preventScroll: true });
  }, [pathname, ref]);
}

export function Layout({ children }) {
  const main = useRef(null);
  const navigation = useNavigation();
  useFocusOnNavigation(main);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-50 rounded-md bg-accent px-4 py-3 font-extrabold text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-2">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} aria-busy={navigation.state === 'loading'} className="flex-1">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <ScrollRestoration getKey={({ pathname }) => pathname} />
    </div>
  );
}
