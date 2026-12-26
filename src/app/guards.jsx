import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Page } from '../components/layout/Page.jsx';
import { ErrorState, Loading, Skeleton } from '../components/ui/States.jsx';
import { SIGNED_OUT, useSession } from '../features/auth/useSession.js';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';

const Waiting = () => (
  <Page>
    <Loading label="Loading your account">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="mt-8 h-64" />
    </Loading>
  </Page>
);

/** Decides what to show. The server checks the session and role again on every request. */
export function RequireRole({ role }) {
  const session = useSession();
  const location = useLocation();
  const [hadSession, setHadSession] = useState(false);
  if (session.data && !hadSession) setHadSession(true);

  if (session.isPending) return <Waiting />;
  if (session.isError) return <Page><ErrorState error={session.error} onRetry={session.refetch} /></Page>;
  if (hadSession && session.data === SIGNED_OUT) return <Navigate to="/" replace />;
  if (!session.data) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  if (role && session.data.role !== role) return <NotFoundPage />;
  return <Outlet />;
}

/** Login and sign-up. Signing in lands here too, and returns to the page that asked for it. */
export function GuestOnly() {
  const session = useSession();
  const { state } = useLocation();
  if (session.isPending) return <Waiting />;
  if (session.data) return <Navigate to={state?.from ?? '/'} replace />;
  return <Outlet />;
}
