import { useState } from 'react';
import { clothOf } from '../../lib/cloth.js';

/** Bound in the title's own cloth colour. Used when a book has no working cover image. */
function ClothCover({ title, author }) {
  return (
    <span className={`${clothOf(title)} flex aspect-[2/3] h-full max-w-full flex-col justify-between rounded-sm bg-cloth p-[8%] text-cloth-foil shadow-cover`}>
      <span className="line-clamp-5 border-y-2 border-cloth-foil py-2 text-base font-extrabold leading-tight [overflow-wrap:anywhere]">{title}</span>
      <span className="line-clamp-2 text-sm leading-tight">{author}</span>
    </span>
  );
}

/** The cover is decorative wherever the title is printed next to it, so its alt text is empty. */
export function BookCover({ book, className = '', eager = false }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const title = book.title ?? 'Book';
  return (
    <span aria-hidden="true" className={`flex items-end justify-center ${className}`}>
      {book.url && failedUrl !== book.url ? (
        <img
          src={book.url}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(book.url)}
          className="max-h-full max-w-full rounded-sm shadow-cover"
        />
      ) : (
        <ClothCover title={title} author={book.author} />
      )}
    </span>
  );
}
