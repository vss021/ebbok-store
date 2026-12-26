import { FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { BookShelf, BookShelfSkeleton } from '../components/book/BookShelf.jsx';
import { Button } from '../components/ui/Button.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState, ErrorState } from '../components/ui/States.jsx';
import { useFavorites, useToggleFavorite } from '../features/favorites/useFavorites.js';

function RemoveButton({ book }) {
  const toggle = useToggleFavorite();
  return (
    <Button variant="ghost" className="-ml-3 !px-3" aria-label={`Remove ${book.title} from favourites`} loading={toggle.isPending} onClick={() => toggle.mutate({ bookId: book._id, saved: true })}>
      <FiTrash2 aria-hidden="true" /> Remove
    </Button>
  );
}

function FavouriteBooks() {
  const favorites = useFavorites();
  if (favorites.isPending) return <BookShelfSkeleton count={4} />;
  if (favorites.isError) return <ErrorState error={favorites.error} onRetry={favorites.refetch} />;
  if (!favorites.data.length) {
    return (
      <EmptyState title="No favourites yet" action={<Link to="/all-books" className={buttonClass('primary')}>Browse all books</Link>}>
        Open a book and choose “Favourite” to keep it on this shelf.
      </EmptyState>
    );
  }
  return <BookShelf books={favorites.data} renderAction={(book) => <RemoveButton book={book} />} />;
}

export function Favourites() {
  return <><PageHeader title="Your favourite books" /><FavouriteBooks /></>;
}
