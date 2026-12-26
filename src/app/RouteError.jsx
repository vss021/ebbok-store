import { useRouteError } from 'react-router-dom';
import { Page } from '../components/layout/Page.jsx';
import { ErrorState } from '../components/ui/States.jsx';
import { Layout } from './Layout.jsx';

/** Also catches a page file that is gone because a new version was deployed. Reloading fixes that. */
export function RouteError() {
  console.error(useRouteError());
  return (
    <Layout>
      <Page className="max-w-2xl">
        <ErrorState error={{ message: 'This page could not be shown.' }} onRetry={() => window.location.reload()} />
      </Page>
    </Layout>
  );
}
