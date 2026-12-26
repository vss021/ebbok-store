import { useId } from 'react';
import { BookCover } from '../../components/book/BookCover.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Field } from '../../components/ui/Field.jsx';
import { FormError } from '../../components/ui/FormError.jsx';
import { useForm } from '../../lib/useForm.js';
import * as check from '../../lib/validators.js';
import { useLanguages } from './useBooks.js';

const BLANK = { url: '', title: '', author: '', price: '', description: '', language: '' };

export function BookForm({ book = BLANK, submitLabel, onSubmit }) {
  const { data: languages = [] } = useLanguages();
  const languageList = useId();
  const form = useForm({
    initial: Object.fromEntries(Object.keys(BLANK).map((name) => [name, String(book[name] ?? '')])),
    validate: (values) => ({
      url: check.imageUrl(values.url),
      title: check.required('Title')(values.title),
      author: check.required('Author')(values.author),
      price: check.price(values.price),
      description: check.required('Description')(values.description),
      language: check.required('Language')(values.language),
    }),
    submit: onSubmit,
  });
  const { url, title, author } = form.values;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_14rem]">
      <form {...form.formProps} className="grid max-w-2xl gap-5 sm:grid-cols-2">
        <div className="empty:hidden sm:col-span-2"><FormError>{form.formError}</FormError></div>
        <Field label="Title" required maxLength={200} className="sm:col-span-2" {...form.field('title')} />
        <Field label="Author" required maxLength={120} className="sm:col-span-2" {...form.field('author')} />
        <Field label="Cover image link" type="url" required maxLength={2048} className="sm:col-span-2" {...form.field('url')} />
        <Field label="Language" required maxLength={40} list={languageList} {...form.field('language')} />
        <datalist id={languageList}>{languages.map((name) => <option key={name} value={name} />)}</datalist>
        <Field label="Price in US dollars" inputMode="decimal" required {...form.field('price')} />
        <Field as="textarea" label="Description" rows={7} required maxLength={5000} className="sm:col-span-2" {...form.field('description')} />
        <Button type="submit" loading={form.submitting} className="sm:col-span-2 sm:justify-self-start">{submitLabel}</Button>
      </form>
      <figure className="hidden lg:block">
        <BookCover book={{ url: check.imageUrl(url) ? '' : url, title: title || 'Title', author: author || 'Author' }} className="h-64" />
        <div className="shelf-board" />
        <figcaption className="mt-3 text-center text-muted">Cover preview</figcaption>
      </figure>
    </div>
  );
}
