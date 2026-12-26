import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { privateKeys, queryKeys } from './queryKeys.js';

/** Mutations toast their failure unless they set meta.inlineErrors and show it on a form. */
export function createQueryClient(options = {}) {
  const endSessionOn401 = (error) => {
    if (error.code !== 'UNAUTHENTICATED') return;
    client.setQueryData(queryKeys.session, null);
    privateKeys.forEach((queryKey) => client.removeQueries({ queryKey }));
  };
  const client = new QueryClient({
    queryCache: new QueryCache({ onError: endSessionOn401 }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        endSessionOn401(error);
        if (!mutation.meta?.inlineErrors) toast.error(error.message);
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (count, error) => count < 2 && (!error.status || error.status >= 500),
        ...options.queries,
      },
      mutations: { retry: false },
    },
  });
  return client;
}
