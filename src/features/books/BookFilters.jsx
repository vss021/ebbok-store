import { useState } from 'react';
import { FiSliders } from 'react-icons/fi';
import { Button } from '../../components/ui/Button.jsx';
import { Field } from '../../components/ui/Field.jsx';
import { BOOK_SORTS } from '../../config/constants.js';
import { useDebouncedText } from '../../lib/useDebouncedText.js';
import { useLanguages } from './useBooks.js';

function PriceField({ label, name, value, error, update }) {
  const [text, setText] = useDebouncedText(value, (next) => update({ [name]: next }, { replace: true }), 500);
  return (
    <Field
      label={label} type="number" inputMode="decimal" min="0" placeholder="Any"
      value={text} error={error} onChange={(event) => setText(event.target.value)}
    />
  );
}

export function BookFilters({ filters, update }) {
  const { data: languages = [] } = useLanguages();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useDebouncedText(filters.q, (q) => update({ q }, { replace: true }));
  const known = !filters.language || languages.some((name) => name.toLowerCase() === filters.language.toLowerCase());
  const options = known ? languages : [filters.language, ...languages];
  const crossed = filters.minPrice !== '' && filters.maxPrice !== '' && Number(filters.minPrice) > Number(filters.maxPrice);

  return (
    <form role="search" aria-label="Books" onSubmit={(event) => event.preventDefault()} className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-start">
      <div className="flex items-end gap-3">
        <Field
          label="Title or author" type="search" className="flex-1" maxLength={100}
          value={search} onChange={(event) => setSearch(event.target.value)}
        />
        <Button variant="secondary" aria-expanded={open} aria-controls="more-filters" onClick={() => setOpen(!open)} className="lg:hidden">
          <FiSliders aria-hidden="true" /> Filters
        </Button>
      </div>
      <div id="more-filters" className={`${open ? 'grid' : 'hidden'} grid-cols-2 gap-4 lg:grid lg:grid-cols-[11rem_7rem_7rem_12rem]`}>
        <Field
          as="select" label="Language" className="col-span-2 lg:col-span-1"
          value={options.find((name) => name.toLowerCase() === filters.language.toLowerCase()) ?? ''}
          onChange={(event) => update({ language: event.target.value })}
        >
          <option value="">All languages</option>
          {options.map((name) => <option key={name}>{name}</option>)}
        </Field>
        <PriceField label="Price from" name="minPrice" value={filters.minPrice} update={update} />
        <PriceField label="Price to" name="maxPrice" value={filters.maxPrice} update={update} error={crossed ? 'Below “from”' : ''} />
        <Field
          as="select" label="Sort by" className="col-span-2 lg:col-span-1"
          value={filters.sort} onChange={(event) => update({ sort: event.target.value })}
        >
          {BOOK_SORTS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </Field>
      </div>
    </form>
  );
}
