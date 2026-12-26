import { useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { ErrorState, Loading, Skeleton } from '../components/ui/States.jsx';
import { BookForm } from '../features/books/BookForm.jsx';
import { useBook, useUpdateBook } from '../features/books/useBooks.js';

export default function UpdateBookPage() {
  const { bookid } = useParams();
  const query = useBook(bookid);
  const updateBook = useUpdateBook();
  const navigate = useNavigate();
  const submit = async (values) => {
    await updateBook.mutateAsync({ ...values, id: bookid });
    navigate(`/view-book-details/${bookid}`);
  };
  return (
    <>
      <PageHeader title="Update book" />
      {query.isPending && <Loading label="Loading the book"><Skeleton className="h-96 max-w-2xl" /></Loading>}
      {query.isError && <ErrorState error={query.error} onRetry={query.refetch} />}
      {query.data && <BookForm key={bookid} book={query.data} submitLabel="Save changes" onSubmit={submit} />}
    </>
  );
}
