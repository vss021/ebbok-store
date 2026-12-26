import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { queryKeys } from '../../lib/queryKeys.js';
import * as api from './cart.api.js';

export const useCart = ({ enabled = true } = {}) =>
  useQuery({ queryKey: queryKeys.cart, queryFn: api.getCart, select: (body) => body.data, enabled });

function useCartChange(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: ({ message }) => {
      toast.success(message);
      return queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });
}

export const useAddToCart = () => useCartChange(api.addToCart);
export const useRemoveFromCart = () => useCartChange(api.removeFromCart);
