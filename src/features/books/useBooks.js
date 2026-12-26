import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { privateKeys, queryKeys } from '../../lib/queryKeys.js';
import * as api from './books.api.js';

const dataOf = (body) => body.data;

export const useBookList = (filters) =>
  useQuery({
    queryKey: queryKeys.bookList(filters),
    queryFn: ({ signal }) => api.listBooks(filters, signal),
    placeholderData: keepPreviousData,
  });

export const useRecentBooks = () =>
  useQuery({ queryKey: queryKeys.recentBooks, queryFn: api.listRecentBooks, select: dataOf });

export const useLanguages = () =>
  useQuery({ queryKey: queryKeys.languages, queryFn: api.listLanguages, select: dataOf, staleTime: 10 * 60_000 });

export const useBook = (id) =>
  useQuery({ queryKey: queryKeys.book(id), queryFn: ({ signal }) => api.getBook(id, signal), select: dataOf });

function useBookChange(mutationFn, { inlineErrors = false } = {}) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    meta: { inlineErrors },
    onSuccess: ({ message }) => {
      toast.success(message);
      queryClient.invalidateQueries({ queryKey: queryKeys.books });
      privateKeys.forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
    },
  });
}

export const useAddBook = () => useBookChange(api.addBook, { inlineErrors: true });
export const useUpdateBook = () => useBookChange(api.updateBook, { inlineErrors: true });
export const useDeleteBook = () => useBookChange(api.deleteBook);
