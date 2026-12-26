import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { queryKeys } from '../../lib/queryKeys.js';
import * as api from './orders.api.js';

const useOrderList = (scope, fetchOrders, filters) =>
  useQuery({
    queryKey: queryKeys.orderList(scope, filters),
    queryFn: ({ signal }) => fetchOrders(filters, signal),
    placeholderData: keepPreviousData,
  });

export const useMyOrders = (filters) => useOrderList('mine', api.listMyOrders, filters);
export const useAllOrders = (filters) => useOrderList('all', api.listAllOrders, filters);

/** Refreshes on failure too: a refused change means the list on screen is out of date. */
function useOrderChange(mutationFn, keys = [queryKeys.orders]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: ({ message }) => toast.success(message),
    onSettled: () => Promise.all(keys.map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  });
}

export const usePlaceOrder = () => useOrderChange(api.placeOrder, [queryKeys.orders, queryKeys.cart]);
export const useCancelOrder = () => useOrderChange(api.cancelOrder);
export const useSetOrderStatus = () => useOrderChange(api.setOrderStatus);
