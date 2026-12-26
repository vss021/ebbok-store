import { BookShelf, BookShelfSkeleton } from '../components/book/BookShelf.jsx';
import { Page } from '../components/layout/Page.jsx';
import { Button } from '../components/ui/Button.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Pagination } from '../components/ui/Pagination.jsx';
import { EmptyState, ErrorState } from '../components/ui/States.jsx';
import { BookFilters } from '../features/books/BookFilters.jsx';
import { useBookFilters } from '../features/books/useBookFilters.js';
import { useBookList } from '../features/books/useBooks.js';
import { countOf } from '../lib/format.js';

function Results({ query, isFiltered, clear, update }) {
  if (query.isPending) return <BookShelfSkeleton count={12} />;
  if (query.isError) return <ErrorState error={query.error} onRetry={query.refetch} />;
  const { data: books, pagination } = query.data;
  const goTo = (page) => {
    update({ page });
    window.scrollTo({ top: 0 });
  };
  return (
    <div aria-busy={query.isPlaceholderData} className={query.isPlaceholderData ? 'opacity-60 transition-opacity' : ''}>
      <div className="mb-6 flex min-h-11 flex-wrap items-center gap-x-4">
        <p role="status" className="text-lg text-muted">{countOf(pagination.total, 'book')}</p>
        {isFiltered && <Button variant="ghost" onClick={clear}>Clear filters</Button>}
      </div>
      {books.length ? (
        <BookShelf books={books} />
      ) : pagination.total ? (
        <EmptyState title="There is no page this far" action={<Button onClick={() => goTo(1)}>Go to page 1</Button>} />
      ) : (
        <EmptyState title={isFiltered ? 'No books match' : 'The first books are on their way'}>
          {isFiltered ? 'Try a shorter search, another language or a wider price range.' : 'Check back soon.'}
        </EmptyState>
      )}
      <Pagination pagination={pagination} onPage={goTo} />
    </div>
  );
}

export default function AllBooksPage() {
  const { filters, request, isFiltered, update, clear } = useBookFilters();
  const query = useBookList(request);
  return (
    <Page>
      <PageHeader title="Explore our collection" />
      <BookFilters filters={filters} update={update} />
      <Results query={query} isFiltered={isFiltered} clear={clear} update={update} />
    </Page>
  );
}
