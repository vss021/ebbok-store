import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { queryKeys } from '../../lib/queryKeys.js';
import * as api from './favorites.api.js';

export const useFavorites = ({ enabled = true } = {}) =>
  useQuery({ queryKey: queryKeys.favorites, queryFn: api.getFavorites, select: (body) => body.data, enabled });

export function useToggleFavorite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ bookId, saved }) => (saved ? api.removeFavorite(bookId) : api.addFavorite(bookId)),
    onSuccess: ({ message }) => {
      toast.success(message);
      return queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
    },
  });
}
