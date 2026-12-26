import { Link } from 'react-router-dom';
import { clothOf, spineHeight } from '../../lib/cloth.js';

const SPINE = 'flex w-full flex-col items-center justify-between rounded-t-sm py-3';
// Stand-ins while books load, or when the store is empty or unreachable.
const BLANKS = ['ash', 'birch', 'cedar', 'elm', 'fir', 'hazel', 'oak', 'yew'];

const Bands = () => <span className="h-1.5 w-full shrink-0 border-y border-cloth-foil" />;

/** A pendant lamp. Its light only shows in the dark theme, so changing theme turns the lamps on. */
const Lamp = () => (
  <span className="flex w-1/3 flex-col items-center">
    <svg viewBox="0 0 80 68" className="h-14 shrink-0 sm:h-20" fill="none">
      <path d="M40 0v32" stroke="rgb(var(--foreground))" strokeWidth="3" />
      <path d="M30 29h20v8c17 3 26 12 28 25H2c2-13 11-22 28-25z" fill="rgb(var(--accent-ink))" stroke="rgb(var(--foreground))" strokeOpacity="0.4" />
      <ellipse cx="40" cy="62" rx="38" ry="4.5" fill="rgb(var(--accent))" />
    </svg>
    <span className="lamp-light -mt-1 w-full flex-1 bg-gradient-to-b from-accent/50 to-accent/0 [clip-path:polygon(32%_0,68%_0,100%_100%,0_100%)]" />
  </span>
);

/** The store's newest books as spines on a lit shelf. Every spine is a link to its book. */
export function SpineShelf({ books }) {
  return (
    <div className="relative pt-20 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-between border-t-4 border-foreground/70">
        <Lamp />
        <Lamp />
        <Lamp />
      </div>
      {books?.length ? (
        <ul aria-label="Newest books" className="relative flex h-72 items-end gap-0.5 px-2 sm:h-80 sm:px-6">
          {books.map((book, index) => (
            <li
              key={book._id}
              className={`flex h-full min-w-0 max-w-20 flex-1 items-end ${index > 6 ? 'hidden sm:flex' : ''}`}
            >
              <Link
                to={`/view-book-details/${book._id}`}
                aria-label={`${book.title} by ${book.author}`}
                title={`${book.title}, ${book.author}`}
                style={{ height: `${spineHeight(book.title)}%` }}
                className={`spine ${clothOf(book.title)} ${SPINE} bg-cloth text-cloth-foil`}
              >
                <Bands />
                <span className="my-2 min-h-0 flex-1 truncate text-base font-extrabold leading-none [writing-mode:vertical-rl] sm:text-lg">
                  {book.title}
                </span>
                <Bands />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div aria-hidden="true" className="relative flex h-72 items-end gap-0.5 px-2 sm:h-80 sm:px-6">
          {BLANKS.map((name) => (
            <span key={name} style={{ height: `${spineHeight(name)}%` }} className={`${clothOf(name)} ${SPINE} max-w-20 flex-1 bg-cloth`}>
              <Bands />
              <Bands />
            </span>
          ))}
        </div>
      )}
      <div className="shelf-board relative" />
    </div>
  );
}
