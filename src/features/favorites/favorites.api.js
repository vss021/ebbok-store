import { request } from '../../lib/api.js';

export const getFavorites = ({ signal }) => request('get', '/favorite/get', { signal });
export const addFavorite = (bookid) => request('put', '/favorite/add', { data: { bookid } });
export const removeFavorite = (bookid) => request('put', '/favorite/remove', { data: { bookid } });
