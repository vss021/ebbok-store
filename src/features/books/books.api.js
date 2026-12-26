import { request } from '../../lib/api.js';

export const listBooks = (params, signal) => request('get', '/books/get-allbooks', { params, signal });
export const listRecentBooks = ({ signal }) => request('get', '/books/get-newbooks', { signal });
export const listLanguages = ({ signal }) => request('get', '/books/get-languages', { signal });
export const getBook = (id, signal) => request('get', `/books/get-book/${encodeURIComponent(id)}`, { signal });
export const addBook = (book) => request('post', '/books/add-book', { data: book });
export const updateBook = ({ id, ...book }) => request('put', '/books/update', { data: { ...book, bookid: id } });
export const deleteBook = (id) => request('delete', `/books/delete/${id}`);
