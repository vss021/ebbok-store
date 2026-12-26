import { Link } from 'react-router-dom';
import { Page } from '../components/layout/Page.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { EmptyShelf } from '../components/ui/States.jsx';
import { useTitle } from '../lib/useTitle.js';

export function NotFoundPage() {
  useTitle('Page not found');
  return (
    <Page className="max-w-2xl text-center">
      <EmptyShelf />
      <h1 className="mt-8 text-3xl font-extrabold sm:text-4xl">This page is not on our shelves</h1>
      <p className="mt-2 text-lg text-muted">The address may be mistyped, or the page may have moved.</p>
      <Link to="/all-books" className={buttonClass('primary', 'mt-6')}>Browse all books</Link>
    </Page>
  );
}
