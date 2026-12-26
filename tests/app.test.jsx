import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ApiError, request } from '../src/lib/api.js';
import { admin, dracula, order, paged, reader, renderApp, serve, signedOut, walden } from './renderApp.jsx';

vi.mock('../src/lib/api.js', async (original) => ({ ...(await original()), request: vi.fn() }));

const as = (user, extra = {}) => ({
  'GET /user/getuser': user ?? signedOut,
  'GET /cart/cart-data': [],
  'GET /favorite/get': [],
  'GET /books/get-languages': ['English', 'Hindi'],
  ...extra,
});
const callsTo = (method, url) => vi.mocked(request).mock.calls.filter((call) => call[0] === method && call[1] === url);
const heading = (name) => screen.findByRole('heading', { level: 1, name });

describe('session and guards', () => {
  it('sends a guest to sign in, then back to the page they asked for', async () => {
    let signedIn = false;
    serve(as(null, {
      'GET /user/getuser': () => (signedIn ? reader : signedOut),
      'POST /user/login': () => { signedIn = true; return { message: 'Welcome', data: reader }; },
    }));
    const { router, user } = renderApp('/cart');
    await heading('Sign in');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText('Username is required')).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toHaveFocus();
    await user.type(screen.getByLabelText('Username'), 'asha');
    await user.type(screen.getByLabelText('Password'), 'secret pass{Enter}');
    await heading('Your cart');
    expect(router.state.location.pathname).toBe('/cart');
    expect(localStorage.length).toBe(0);
  });

  it('shows a wrong password on the form', async () => {
    serve(as(null, { 'POST /user/login': new ApiError({ status: 401, code: 'INVALID_CREDENTIALS', message: 'Username or password is incorrect.' }) }));
    const { user } = renderApp('/login');
    await user.type(await screen.findByLabelText('Username'), 'asha');
    await user.type(screen.getByLabelText('Password'), 'nope{Enter}');
    expect(await screen.findByRole('alert')).toHaveTextContent('Username or password is incorrect.');
  });

  it('hides admin pages from readers and shows a 404 for unknown addresses', async () => {
    serve(as(reader));
    const { router } = renderApp('/profile/add-book');
    await heading('This page is not on our shelves');
    await router.navigate('/nowhere');
    await heading('This page is not on our shelves');
  });

  it('signs out to the home page', async () => {
    serve(as(reader, { 'GET /books/get-newbooks': [], 'POST /user/logout': { message: 'You are signed out.', data: null } }));
    const { router, user } = renderApp('/profile');
    await user.click(await screen.findByRole('button', { name: 'Sign out' }));
    await heading('Find your next favourite book');
    expect(router.state.location.pathname).toBe('/');
    expect((await screen.findAllByRole('link', { name: 'Sign in' })).length).toBeGreaterThan(0);
  });

  it('puts server field errors on the sign-up fields', async () => {
    serve(as(null, { 'POST /user/sign-up': new ApiError({ status: 409, code: 'ACCOUNT_EXISTS', message: 'Taken', fieldErrors: { userName: 'This username is taken' } }) }));
    const { user } = renderApp('/sign-up');
    await user.type(await screen.findByLabelText('Username'), 'asha');
    await user.type(screen.getByLabelText('Email'), 'a@b.co');
    await user.type(screen.getByLabelText('Password'), 'long enough');
    await user.type(screen.getByLabelText('Delivery address'), '1 Library Lane');
    await user.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByText('This username is taken')).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toBeInvalid();
  });
});

describe('browsing', () => {
  it('reads filters from the address and writes changes back to it', async () => {
    serve(as(null, { 'GET /books/get-allbooks': paged([walden]) }));
    const { router, user } = renderApp('/all-books?language=Hindi&page=3');
    await screen.findByRole('link', { name: 'Walden' });
    expect(callsTo('get', '/books/get-allbooks')[0][2].params).toEqual({ language: 'Hindi', sort: 'newest', page: 3, limit: 12 });
    await user.type(screen.getByLabelText('Title or author'), 'thor');
    await waitFor(() => expect(router.state.location.search).toBe('?language=Hindi&q=thor'));
    await user.selectOptions(screen.getByLabelText('Sort by'), 'price-asc');
    await waitFor(() => expect(callsTo('get', '/books/get-allbooks').at(-1)[2].params).toMatchObject({ q: 'thor', sort: 'price-asc', page: 1 }));
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByLabelText('Title or author')).toHaveValue('');
  });

  it('offers a retry after a failure and explains an empty result', async () => {
    let fail = true;
    serve(as(null, { 'GET /books/get-allbooks': () => (fail ? new ApiError({ message: 'We could not reach the store.' }) : paged([])) }));
    const { user } = renderApp('/all-books?q=zzz');
    await screen.findByText('We could not reach the store.');
    fail = false;
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    await screen.findByRole('heading', { name: 'No books match' });
  });

  it('lets a reader add a book to the cart and favourites', async () => {
    const cart = [];
    serve(as(reader, {
      'GET /books/get-book/b1': walden,
      'GET /cart/cart-data': () => [...cart],
      'PUT /cart/add': () => { cart.push(walden); return { message: 'Added to your cart.', data: {} }; },
      'PUT /favorite/add': { message: 'Saved to favourites.', data: {} },
    }));
    const { user } = renderApp('/view-book-details/b1');
    await user.click(await screen.findByRole('button', { name: 'Add to cart' }));
    await screen.findByRole('link', { name: /View cart/ });
    await user.click(screen.getByRole('button', { name: 'Favourite' }));
    expect(callsTo('put', '/favorite/add')[0][2].data).toEqual({ bookid: 'b1' });
  });

  it('says so when a book is gone', async () => {
    serve(as(null, { 'GET /books/get-book/b9': new ApiError({ status: 404, code: 'NOT_FOUND', message: 'Gone' }) }));
    renderApp('/view-book-details/b9');
    await screen.findByRole('heading', { name: 'This book is no longer in the store' });
  });
});

describe('ordering', () => {
  it('sends only the total, never the books, and says no payment is taken', async () => {
    serve(as(reader, {
      'GET /cart/cart-data': [walden, dracula],
      'POST /order/place-order': { message: 'Order placed for 2 books. No payment was taken.', data: {} },
      'GET /order/my-orders': paged([order]),
    }));
    const { user } = renderApp('/cart');
    expect(await screen.findByText('$7.60')).toBeInTheDocument();
    expect(screen.getByText(/No payment is taken on this site/)).toBeInTheDocument();
    await user.dblClick(screen.getByRole('button', { name: 'Place order' }));
    await heading('Your order history');
    expect(callsTo('post', '/order/place-order')).toHaveLength(1);
    expect(callsTo('post', '/order/place-order')[0][2].data).toEqual({ expectedTotal: 7.6 });
  });

  it('shows orders for deleted books and cancels only after confirmation', async () => {
    const gone = { ...order, _id: 'o2', bookId: null, title: null, author: null, price: null, url: null, status: 'Delivered' };
    serve(as(reader, { 'GET /order/my-orders': paged([order, gone]), 'PUT /order/cancel/o1': { message: 'Order canceled.', data: null } }));
    const { user } = renderApp('/profile/orderhistory');
    await screen.findByText('A book that is no longer in the store');
    const cancelButtons = screen.getAllByRole('button', { name: /^Cancel the order/ });
    expect(cancelButtons).toHaveLength(1);
    await user.click(cancelButtons[0]);
    expect(callsTo('put', '/order/cancel/o1')).toHaveLength(0);
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancel order' }));
    await waitFor(() => expect(callsTo('put', '/order/cancel/o1')).toHaveLength(1));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });
});

describe('admin', () => {
  it('changes a status and shows delivery details', async () => {
    const mine = { ...order, user: { userName: 'asha', email: 'asha@shop.test', address: '1 Library Lane' } };
    serve(as(admin, { 'GET /order/all-order': paged([mine]), 'PUT /order/order-status/o1': { message: 'Saved', data: {} } }));
    const { user } = renderApp('/profile');
    await user.selectOptions(await screen.findByLabelText('New status for Walden'), 'Out For Delivery');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(callsTo('put', '/order/order-status/o1')[0][2].data).toEqual({ status: 'Out For Delivery' }));
    await user.click(screen.getByRole('button', { name: /^Delivery details/ }));
    expect(within(screen.getByRole('dialog')).getByText('1 Library Lane')).toBeInTheDocument();
  });

  it('validates a new book before sending it', async () => {
    serve(as(admin, { 'GET /books/get-book/b1': walden, 'POST /books/add-book': { message: 'Added', data: walden } }));
    const { user } = renderApp('/profile/add-book');
    await user.click(await screen.findByRole('button', { name: 'Add book' }));
    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(screen.getByText('Enter a price')).toBeInTheDocument();
    expect(callsTo('post', '/books/add-book')).toHaveLength(0);
    await user.type(screen.getByLabelText('Title'), 'Walden');
    await user.type(screen.getByLabelText('Author'), 'Thoreau');
    await user.type(screen.getByLabelText('Cover image link'), 'https://img.test/a.jpg');
    await user.type(screen.getByLabelText('Language'), 'English');
    await user.type(screen.getByLabelText('Price in US dollars'), '7.50');
    await user.type(screen.getByLabelText('Description'), 'A pond.');
    await user.click(screen.getByRole('button', { name: 'Add book' }));
    await heading('Walden');
  });

  it('deletes a book only after confirmation', async () => {
    serve(as(admin, { 'GET /books/get-book/b1': walden, 'GET /books/get-allbooks': paged([]), 'DELETE /books/delete/b1': { message: 'Book deleted.', data: null } }));
    const { user } = renderApp('/view-book-details/b1');
    await user.click(await screen.findByRole('button', { name: 'Delete' }));
    expect(callsTo('delete', '/books/delete/b1')).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Delete book' }));
    await heading('Explore our collection');
  });
});

describe('theme', () => {
  it('switches and is remembered', async () => {
    serve(as(null, { 'GET /books/get-newbooks': [walden] }));
    const { user } = renderApp('/');
    await screen.findByRole('link', { name: 'Walden by Henry David Thoreau' });
    await user.click(screen.getByRole('button', { name: 'Use the dark theme' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('ebookstore-theme')).toBe('dark');
  });
});
