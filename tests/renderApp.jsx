import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { vi } from 'vitest';
import { routes } from '../src/app/routes.jsx';
import { ApiError, request } from '../src/lib/api.js';
import { createQueryClient } from '../src/lib/queryClient.js';

export const reader = { _id: 'u1', userName: 'asha', email: 'asha@shop.test', address: '1 Library Lane', role: 'user' };
export const admin = { ...reader, _id: 'u2', userName: 'keeper', role: 'admin' };
export const walden = {
  _id: 'b1', title: 'Walden', author: 'Henry David Thoreau', price: 7.5, language: 'English', description: 'A pond.', url: '/covers/walden.svg',
};
export const dracula = { ...walden, _id: 'b2', title: 'Dracula', author: 'Bram Stoker', price: 0.1 };
export const order = {
  _id: 'o1', status: 'Order Placed', createdAt: '2026-12-01T10:00:00Z', bookId: 'b1', title: 'Walden', author: 'Henry David Thoreau', price: 7.5, url: '/covers/walden.svg',
};
export const paged = (data) => ({ message: 'OK', data, pagination: { page: 1, limit: 12, total: data.length, pages: 1 } });

/**
 * Answers requests from a "METHOD /path" table. A value may be data, a full body with
 * a message, an ApiError to throw, or a function of the request options.
 */
export function serve(table) {
  vi.mocked(request).mockImplementation(async (method, url, options = {}) => {
    const key = `${method.toUpperCase()} ${url}`;
    if (!(key in table)) throw new Error(`Unexpected request: ${key}`);
    const answer = typeof table[key] === 'function' ? table[key](options) : table[key];
    if (answer instanceof Error) throw answer;
    return answer?.message ? answer : { message: 'OK', data: answer };
  });
}

export const signedOut = new ApiError({ status: 401, code: 'UNAUTHENTICATED', message: 'Sign in to continue.' });

export function renderApp(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <QueryClientProvider client={createQueryClient({ queries: { retry: false } })}>
      <RouterProvider router={router} />
      <ToastContainer />
    </QueryClientProvider>,
  );
  return { router, user: userEvent.setup() };
}
