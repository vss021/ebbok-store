import { useRef } from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { BookCover } from '../components/book/BookCover.jsx';
import { Page } from '../components/layout/Page.jsx';
import { Button } from '../components/ui/Button.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState, ErrorState, Loading, Skeleton } from '../components/ui/States.jsx';
import { useSession } from '../features/auth/useSession.js';
import { useCart, useRemoveFromCart } from '../features/cart/useCart.js';
import { usePlaceOrder } from '../features/orders/useOrders.js';
import { countOf, formatPrice, totalOf } from '../lib/format.js';

function CartItem({ book }) {
  const remove = useRemoveFromCart();
  return (
    <li className="flex items-center gap-4 border-b border-border py-5 sm:gap-6">
      <BookCover book={book} className="h-28 w-20 shrink-0" />
      <div className="min-w-0 flex-1">
        <h2 className="text-xl font-extrabold leading-snug">
          <Link to={`/view-book-details/${book._id}`} className="hover:underline">{book.title}</Link>
        </h2>
        <p className="text-muted">{book.author}</p>
        <p className="mt-1 text-lg font-medium lining-nums">{formatPrice(book.price)}</p>
      </div>
      <Button variant="ghost" className="px-3" aria-label={`Remove ${book.title}`} loading={remove.isPending} onClick={() => remove.mutate(book._id)}>
        {!remove.isPending && <FiTrash2 aria-hidden="true" size={20} />}
      </Button>
    </li>
  );
}

function Summary({ books }) {
  const { data: user } = useSession();
  const placeOrder = usePlaceOrder();
  const navigate = useNavigate();
  const total = totalOf(books);
  // Blocks a second click before the button is redrawn, or while the next page loads.
  const sending = useRef(false);

  const submit = () => {
    if (sending.current) return;
    sending.current = true;
    placeOrder.mutate(total, {
      onSuccess: () => navigate('/profile/orderhistory'),
      onError: () => { sending.current = false; },
    });
  };

  return (
    <section aria-labelledby="summary" className="rounded-lg border border-border bg-surface p-6 lg:sticky lg:top-24">
      <h2 id="summary" className="text-2xl font-extrabold">Your order</h2>
      <dl className="mt-4 space-y-4 text-lg">
        <div className="flex items-baseline justify-between gap-4">
          <dt>{countOf(books.length, 'book')}</dt>
          <dd className="text-2xl font-extrabold lining-nums">{formatPrice(total)}</dd>
        </div>
        <div className="border-t border-border pt-4">
          <dt className="text-muted">Deliver to</dt>
          <dd className="whitespace-pre-line [overflow-wrap:anywhere]">{user?.address || 'No address yet'}</dd>
          <dd>
            <Link to="/profile/setting" className="inline-flex min-h-11 items-center font-medium text-link underline underline-offset-4">Change address</Link>
          </dd>
        </div>
      </dl>
      <Button
        className="mt-3 w-full"
        loading={placeOrder.isPending}
        onClick={submit}
      >
        Place order
      </Button>
      <p className="mt-3 text-muted">
        No payment is taken on this site. Placing an order sends it to the store, and you can cancel it until it is out
        for delivery.
      </p>
    </section>
  );
}

function CartContents() {
  const cart = useCart();
  if (cart.isPending) {
    return <Loading label="Loading your cart"><Skeleton className="h-28" /><Skeleton className="mt-5 h-28" /></Loading>;
  }
  if (cart.isError) return <ErrorState error={cart.error} onRetry={cart.refetch} />;
  if (!cart.data.length) {
    return (
      <EmptyState title="Your cart is empty" action={<Link to="/all-books" className={buttonClass('primary')}>Browse all books</Link>}>
        Books you add will wait for you here.
      </EmptyState>
    );
  }
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
      <ul className="border-t border-border">{cart.data.map((book) => <CartItem key={book._id} book={book} />)}</ul>
      <Summary books={cart.data} />
    </div>
  );
}

export default function CartPage() {
  return <Page><PageHeader title="Your cart" /><CartContents /></Page>;
}
