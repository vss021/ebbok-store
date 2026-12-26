import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Button } from './Button.jsx';

export function Pagination({ pagination, onPage }) {
  const { page, pages } = pagination;
  if (pages <= 1 && page === 1) return null;
  return (
    <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-4">
      <Button variant="secondary" disabled={page <= 1} onClick={() => onPage(Math.min(page - 1, pages))}>
        <FiChevronLeft aria-hidden="true" /> Previous
      </Button>
      <p aria-live="polite" className="tabular-nums">Page {page} of {pages}</p>
      <Button variant="secondary" disabled={page >= pages} onClick={() => onPage(page + 1)}>
        Next <FiChevronRight aria-hidden="true" />
      </Button>
    </nav>
  );
}
