import { Link } from 'react-router-dom';
import { BookCover } from '../../components/book/BookCover.jsx';
import { Loading, Skeleton } from '../../components/ui/States.jsx';
import { formatDate, formatPrice } from '../../lib/format.js';
import { StatusBadge } from './StatusBadge.jsx';

const GONE = 'A book that is no longer in the store';

/** One order. A deleted book keeps its title and price here but has no page to link to. */
export function OrderRow({ order, showStatus = true, children }) {
  const title = order.title ?? GONE;
  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border py-5">
      <div className="flex min-w-0 flex-[1_1_18rem] items-center gap-4">
        <BookCover book={order} className="h-24 w-16 shrink-0 overflow-hidden" />
        <div className="min-w-0">
          <h2 className="text-xl font-extrabold leading-snug">
            {order.bookId ? <Link to={`/view-book-details/${order.bookId}`} className="hover:underline">{title}</Link> : title}
          </h2>
          {order.author && <p className="text-muted">{order.author}</p>}
          <p className="mt-1 lining-nums">
            <span className="font-medium">{formatPrice(order.price)}</span>
            <span className="text-muted"> · Ordered {formatDate(order.createdAt)}</span>
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {showStatus && <StatusBadge status={order.status} />}
        {children}
      </div>
    </li>
  );
}

export const OrderListSkeleton = () => (
  <Loading label="Loading orders">
    {['a', 'b', 'c'].map((key) => <Skeleton key={key} className="mb-5 h-24" />)}
  </Loading>
);
