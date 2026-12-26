import { Link } from 'react-router-dom';
import { BookShelf, BookShelfSkeleton } from '../components/book/BookShelf.jsx';
import { SpineShelf } from '../components/book/SpineShelf.jsx';
import { Page } from '../components/layout/Page.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { EmptyState, ErrorState } from '../components/ui/States.jsx';
import { useLanguages, useRecentBooks } from '../features/books/useBooks.js';
import { useTitle } from '../lib/useTitle.js';

function Languages() {
  const { data: languages } = useLanguages();
  if (!languages?.length) return null;
  return (
    <section className="mt-20">
      <h2 className="text-3xl font-extrabold">Read in your language</h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {languages.map((language) => (
          <li key={language}>
            <Link to={`/all-books?${new URLSearchParams({ language })}`} className={buttonClass('secondary')}>{language}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RecentlyAdded({ query }) {
  if (query.isPending) return <BookShelfSkeleton />;
  if (query.isError) return <ErrorState error={query.error} onRetry={query.refetch} />;
  if (!query.data.length) return <EmptyState title="The first books are on their way">Check back soon.</EmptyState>;
  return <BookShelf books={query.data} />;
}

export default function HomePage() {
  useTitle();
  const recent = useRecentBooks();
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-x-12 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[5fr_6fr] lg:px-8 lg:pt-0">
          <div className="pb-10 lg:pb-0">
            <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">Find your next favourite book</h1>
            <p className="mt-5 max-w-md text-xl leading-relaxed text-muted">
              Pull one off the shelf. Save the ones you love, and order when you are ready.
            </p>
            <Link to="/all-books" className={buttonClass('primary', 'mt-8 px-7 text-lg')}>Explore our collection</Link>
          </div>
          <SpineShelf books={recent.data} />
        </div>
      </section>
      <Page className="max-w-7xl pt-14">
        <section>
          <h2 className="mb-6 text-3xl font-extrabold">Recently added books</h2>
          <RecentlyAdded query={recent} />
        </section>
        <Languages />
      </Page>
    </>
  );
}
