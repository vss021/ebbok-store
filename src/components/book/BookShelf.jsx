import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/format.js';
import { Loading, Skeleton } from '../ui/States.jsx';
import { BookCover } from './BookCover.jsx';

const GRID = 'grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-4';

/** Rows of covers standing on boards. `renderAction` adds a control under a book. */
export function BookShelf({ books, renderAction }) {
  return (
    <ul className={GRID}>
      {books.map((book) => (
        <li key={book._id} className="group relative flex flex-col">
          <BookCover
            book={book}
            className="h-52 px-3 transition-transform duration-200 ease-out group-hover:-translate-y-1.5 sm:h-64 sm:px-5"
          />
          <div className="shelf-board" />
          <div className="flex flex-1 flex-col px-3 pt-4 sm:px-5">
            <h3 className="line-clamp-2 text-lg font-extrabold leading-snug">
              <Link to={`/view-book-details/${book._id}`} className="rounded-sm group-hover:underline after:absolute after:inset-0">
                {book.title}
              </Link>
            </h3>
            <p className="line-clamp-1 text-muted">{book.author}</p>
            <p className="mt-1 text-lg font-medium lining-nums">{formatPrice(book.price)}</p>
            {renderAction && <div className="relative z-10 mt-2">{renderAction(book)}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BookShelfSkeleton({ count = 8 }) {
  return (
    <Loading label="Loading books">
      <div className={GRID}>
        {Array.from({ length: count }, (_, index) => (
          <div key={index}>
            <div className="flex h-52 items-end justify-center px-5 sm:h-64">
              <Skeleton className="aspect-[2/3] h-[90%] max-w-full" />
            </div>
            <div className="shelf-board" />
            <Skeleton className="mx-5 mt-4 h-5" />
            <Skeleton className="mx-5 mt-2 h-4 w-1/2" />
          </div>
        ))}
      </div>
    </Loading>
  );
}
