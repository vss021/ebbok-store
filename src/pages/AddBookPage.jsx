import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { BookForm } from '../features/books/BookForm.jsx';
import { useAddBook } from '../features/books/useBooks.js';

export default function AddBookPage() {
  const addBook = useAddBook();
  const navigate = useNavigate();
  const submit = async (values) => {
    const { data } = await addBook.mutateAsync(values);
    navigate(`/view-book-details/${data._id}`);
  };
  return <><PageHeader title="Add a new book" /><BookForm submitLabel="Add book" onSubmit={submit} /></>;
}
