import { useState } from 'react';
import { FiMenu, FiSearch, FiX } from 'react-icons/fi';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSession } from '../../features/auth/useSession.js';
import { useCart } from '../../features/cart/useCart.js';
import { countOf } from '../../lib/format.js';
import { buttonClass } from '../ui/buttonClass.js';
import { Logo } from './Logo.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';

const linkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center gap-2 border-b-2 px-1 text-lg font-medium transition-colors duration-150 hover:text-link ${
    isActive ? 'border-accent' : 'border-transparent'
  }`;

function HeaderSearch({ onDone, className = '' }) {
  const navigate = useNavigate();
  const search = (event) => {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get('q').trim();
    event.currentTarget.reset();
    navigate(q ? `/all-books?${new URLSearchParams({ q })}` : '/all-books');
    onDone?.();
  };
  return (
    <form role="search" aria-label="Site" onSubmit={search} className={`relative ${className}`}>
      <input
        type="search"
        name="q"
        aria-label="Search by title or author"
        placeholder="Title or author"
        className="h-11 w-full rounded-md border border-control bg-raised pl-3 pr-12 placeholder:text-muted"
      />
      <button type="submit" aria-label="Search" className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-md">
        <FiSearch aria-hidden="true" size={20} />
      </button>
    </form>
  );
}

function NavLinks({ user, onDone }) {
  const isReader = user?.role === 'user';
  const { data: cart } = useCart({ enabled: isReader });
  return (
    <>
      <NavLink to="/all-books" className={linkClass} onClick={onDone}>All books</NavLink>
      <NavLink to="/about-us" className={linkClass} onClick={onDone}>About us</NavLink>
      {isReader && (
        <NavLink to="/cart" className={linkClass} onClick={onDone}>
          Cart
          {cart?.length > 0 && (
            <span className="min-w-6 rounded-full bg-accent px-1.5 text-center text-sm font-extrabold lining-nums leading-6 text-accent-ink">
              {cart.length}
              <span className="sr-only"> {countOf(cart.length, 'book').replace(/^\d+ /, '')}</span>
            </span>
          )}
        </NavLink>
      )}
      {user && (
        <NavLink to="/profile" className={linkClass} onClick={onDone}>{isReader ? 'Profile' : 'Admin'}</NavLink>
      )}
    </>
  );
}

const GuestLinks = ({ onDone, className }) => (
  <div className={className}>
    <Link to="/login" onClick={onDone} className={buttonClass('ghost')}>Sign in</Link>
    <Link to="/sign-up" onClick={onDone} className={buttonClass('primary')}>Sign up</Link>
  </div>
);

export function Header() {
  const { data: user, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isGuest = !user && !isPending;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="EBookStore home" onClick={close} className="rounded-md"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex"><NavLinks user={user} /></nav>
        <div className="ml-auto flex items-center gap-1">
          <HeaderSearch className="mr-2 hidden w-60 lg:block" />
          <ThemeToggle />
          {isGuest && <GuestLinks className="hidden gap-1 lg:flex" />}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-foreground/10 lg:hidden"
          >
            {open ? <FiX aria-hidden="true" size={24} /> : <FiMenu aria-hidden="true" size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div
          id="mobile-menu"
          onKeyDown={(event) => event.key === 'Escape' && close()}
          className="border-t border-border px-4 pb-6 pt-4 sm:px-6 lg:hidden"
        >
          <HeaderSearch onDone={close} />
          <nav aria-label="Main" className="mt-3 flex flex-col items-start gap-1"><NavLinks user={user} onDone={close} /></nav>
          {isGuest && <GuestLinks onDone={close} className="mt-4 grid grid-cols-2 gap-3" />}
        </div>
      )}
    </header>
  );
}
