import { useSearchParams } from 'react-router-dom';
import { BOOK_SORTS, BOOKS_PER_PAGE } from '../../config/constants.js';

const numberOrBlank = (value) => (value && Number(value) >= 0 ? String(Number(value)) : '');

/** Filters live in the URL, so a view can be shared, reloaded and reached with the back button. */
export function useBookFilters() {
  const [params, setParams] = useSearchParams();
  const sort = params.get('sort');
  const filters = {
    q: (params.get('q') ?? '').trim().slice(0, 100),
    language: params.get('language') ?? '',
    minPrice: numberOrBlank(params.get('minPrice')),
    maxPrice: numberOrBlank(params.get('maxPrice')),
    sort: BOOK_SORTS.some((option) => option.value === sort) ? sort : BOOK_SORTS[0].value,
    page: Math.max(1, Math.trunc(Number(params.get('page'))) || 1),
  };
  const isFiltered = Boolean(filters.q || filters.language || filters.minPrice || filters.maxPrice);

  const update = (changes, options) =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (!('page' in changes)) next.delete('page');
      for (const [name, value] of Object.entries(changes)) {
        if (value === '' || (name === 'page' && value === 1)) next.delete(name);
        else next.set(name, value);
      }
      return next;
    }, options);

  // Blank filters are left out of the request.
  const request = Object.fromEntries(
    Object.entries({ ...filters, limit: BOOKS_PER_PAGE }).filter(([, value]) => value !== ''),
  );
  return { filters, request, isFiltered, update, clear: () => setParams({}) };
}
