import { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { BookCover } from '../components/book/BookCover.jsx';
import { Page } from '../components/layout/Page.jsx';
import { Button } from '../components/ui/Button.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { ConfirmDialog } from '../components/ui/Dialog.jsx';
import { EmptyState, ErrorState, Loading, Skeleton } from '../components/ui/States.jsx';
import { useSession } from '../features/auth/useSession.js';
import { useBook, useDeleteBook } from '../features/books/useBooks.js';
import { useAddToCart, useCart } from '../features/cart/useCart.js';
import { useFavorites, useToggleFavorite } from '../features/favorites/useFavorites.js';
import { formatPrice } from '../lib/format.js';
import { useTitle } from '../lib/useTitle.js';

function ReaderActions({ bookId }) {
  const cart = useCart();
  const favorites = useFavorites();
  const addToCart = useAddToCart();
  const toggleFavorite = useToggleFavorite();
  const inCart = cart.data?.some((book) => book._id === bookId);
  const saved = favorites.data?.some((book) => book._id === bookId) ?? false;
  const Heart = saved ? FaHeart : FaRegHeart;
  return (
    <>
      {inCart ? (
        <Link to="/cart" className={buttonClass('primary')}>In your cart. View cart</Link>
      ) : (
        <Button loading={addToCart.isPending || cart.isPending} onClick={() => addToCart.mutate(bookId)}>Add to cart</Button>
      )}
      <Button
        variant="secondary"
        aria-pressed={saved}
        loading={toggleFavorite.isPending || favorites.isPending}
        onClick={() => toggleFavorite.mutate({ bookId, saved })}
      >
        <Heart aria-hidden="true" className="text-danger" /> Favourite
      </Button>
    </>
  );
}

function AdminActions({ book }) {
  const [confirming, setConfirming] = useState(false);
  const deleteBook = useDeleteBook();
  const navigate = useNavigate();
  const remove = () =>
    deleteBook.mutate(book._id, {
      onSuccess: () => navigate('/all-books', { replace: true }),
      onError: () => setConfirming(false),
    });
  return (
    <>
      <Link to={`/profile/update-book/${book._id}`} className={buttonClass('primary')}><FiEdit2 aria-hidden="true" /> Edit</Link>
      <Button variant="danger" onClick={() => setConfirming(true)}><FiTrash2 aria-hidden="true" /> Delete</Button>
      {confirming && (
        <ConfirmDialog
          title={`Delete “${book.title}”?`}
          confirmLabel="Delete book"
          loading={deleteBook.isPending}
          onConfirm={remove}
          onClose={() => setConfirming(false)}
        >
          It leaves the store and every cart and favourites list. Past orders keep its title and price.
        </ConfirmDialog>
      )}
    </>
  );
}

function Actions({ book }) {
  const { data: user, isPending } = useSession();
  const { pathname } = useLocation();
  if (isPending) return <Skeleton className="h-11 w-40" />;
  if (!user) return <Link to="/login" state={{ from: pathname }} className={buttonClass('primary')}>Sign in to order</Link>;
  return user.role === 'admin' ? <AdminActions book={book} /> : <ReaderActions bookId={book._id} />;
}

const LAYOUT = 'grid gap-10 md:grid-cols-[2fr_3fr] md:gap-14 lg:gap-20';

function BookDetails({ book }) {
  useTitle(book.title);
  return (
    <article className={LAYOUT}>
      <div>
        <BookCover book={book} eager className="h-80 sm:h-[28rem]" />
        <div className="shelf-board" />
      </div>
      <div>
        <h1 className="text-4xl font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-5xl">{book.title}</h1>
        <p className="mt-2 text-xl text-muted">
          by{' '}
          <Link to={`/all-books?${new URLSearchParams({ q: book.author })}`} className="font-medium text-link underline underline-offset-4">
            {book.author}
          </Link>
        </p>
        <p className="mt-6 text-3xl font-extrabold lining-nums">{formatPrice(book.price)}</p>
        <div className="mt-6 flex flex-wrap gap-3"><Actions book={book} /></div>
        <p className="mt-10 max-w-prose whitespace-pre-line font-serif text-xl leading-relaxed [overflow-wrap:anywhere]">{book.description}</p>
        <dl className="mt-8 flex gap-3 border-t border-border pt-4 text-lg">
          <dt className="text-muted">Language</dt>
          <dd className="font-medium">{book.language}</dd>
        </dl>
      </div>
    </article>
  );
}

export default function BookDetailsPage() {
  const { bookid } = useParams();
  const query = useBook(bookid);
  if (query.isPending) {
    return (
      <Page>
        <Loading label="Loading the book">
          <div className={LAYOUT}>
            <div>
              <Skeleton className="mx-auto h-80 w-3/5 sm:h-[28rem]" />
              <div className="shelf-board" />
            </div>
            <div><Skeleton className="h-12 w-3/4" /><Skeleton className="mt-6 h-40" /></div>
          </div>
        </Loading>
      </Page>
    );
  }
  if (query.isError) {
    return (
      <Page>
        {[400, 404].includes(query.error.status) ? (
          <EmptyState title="This book is no longer in the store" action={<Link to="/all-books" className={buttonClass('primary')}>Browse all books</Link>} />
        ) : (
          <ErrorState error={query.error} onRetry={query.refetch} />
        )}
      </Page>
    );
  }
  return <Page><BookDetails book={query.data} /></Page>;
}
