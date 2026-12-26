import { request } from '../../lib/api.js';

export const getCart = ({ signal }) => request('get', '/cart/cart-data', { signal });
export const addToCart = (bookid) => request('put', '/cart/add', { data: { bookid } });
export const removeFromCart = (bookid) => request('put', `/cart/remove/${bookid}`);
