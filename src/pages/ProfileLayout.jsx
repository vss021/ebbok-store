import { FiLogOut } from 'react-icons/fi';
import { NavLink, Outlet } from 'react-router-dom';
import { Page } from '../components/layout/Page.jsx';
import { Button } from '../components/ui/Button.jsx';
import { useLogOut, useSession } from '../features/auth/useSession.js';

const LINKS = {
  user: [['/profile', 'Favourites'], ['/profile/orderhistory', 'Order history'], ['/profile/setting', 'Settings']],
  admin: [['/profile', 'All orders'], ['/profile/add-book', 'Add a book'], ['/profile/setting', 'Settings']],
};

const linkClass = ({ isActive }) =>
  `flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-lg font-medium transition-colors duration-150 ${
    isActive ? 'bg-accent text-accent-ink' : 'hover:bg-foreground/10'
  }`;

export default function ProfileLayout() {
  const { data: user } = useSession();
  const logOut = useLogOut();
  if (!user) return null;
  return (
    <Page className="grid max-w-7xl grid-cols-1 items-start gap-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
      <aside className="md:sticky md:top-24">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="cloth-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cloth text-xl font-extrabold uppercase text-cloth-foil">
            {user.userName[0]}
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold leading-tight" title={user.userName}>{user.userName}</p>
            <p className="truncate text-muted" title={user.email}>{user.email}</p>
          </div>
        </div>
        <nav aria-label="Profile" className="mt-5 flex flex-wrap gap-1 md:flex-col">
          {LINKS[user.role].map(([to, label]) => <NavLink key={to} to={to} end className={linkClass}>{label}</NavLink>)}
        </nav>
        <Button variant="ghost" loading={logOut.isPending} onClick={() => logOut.mutate()} className="mt-1 !px-3 !text-lg !font-medium md:w-full md:!justify-start">
          <FiLogOut aria-hidden="true" /> Sign out
        </Button>
      </aside>
      <div className="min-w-0"><Outlet /></div>
    </Page>
  );
}
