import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { privateKeys, queryKeys } from '../../lib/queryKeys.js';
import * as api from './auth.api.js';

/** Set when someone signs out on purpose, so a private page leads home and not to the login page. */
export const SIGNED_OUT = false;

/** Who is signed in, according to the server. `data` is falsy for a guest. */
export function useSession() {
  return useQuery({
    queryKey: queryKeys.session,
    queryFn: async (context) => {
      try {
        return (await api.getSession(context)).data;
      } catch (error) {
        if (error.status === 401) return null;
        throw error;
      }
    },
    staleTime: 5 * 60_000,
  });
}

export function useLogIn() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.logIn,
    meta: { inlineErrors: true },
    onSuccess: ({ data }) => {
      privateKeys.forEach((queryKey) => queryClient.removeQueries({ queryKey }));
      queryClient.setQueryData(queryKeys.session, data);
    },
  });
}

export const useSignUp = () => useMutation({ mutationFn: api.signUp, meta: { inlineErrors: true } });

export function useLogOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.logOut,
    onSuccess: ({ message }) => {
      queryClient.setQueryData(queryKeys.session, SIGNED_OUT);
      privateKeys.forEach((queryKey) => queryClient.removeQueries({ queryKey }));
      toast.info(message);
    },
  });
}

export function useSaveAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.saveAddress,
    meta: { inlineErrors: true },
    onSuccess: ({ data, message }) => {
      queryClient.setQueryData(queryKeys.session, data);
      toast.success(message);
    },
  });
}

export const useChangePassword = () =>
  useMutation({
    mutationFn: api.changePassword,
    meta: { inlineErrors: true },
    onSuccess: ({ message }) => toast.success(message),
  });
