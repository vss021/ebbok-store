import { request } from '../../lib/api.js';

export const getSession = ({ signal }) => request('get', '/user/getuser', { signal });
export const logIn = (credentials) => request('post', '/user/login', { data: credentials });
export const signUp = (account) => request('post', '/user/sign-up', { data: account });
export const logOut = () => request('post', '/user/logout');
export const saveAddress = (address) => request('put', '/user/update-address', { data: { address } });
export const changePassword = (passwords) => request('put', '/user/change-password', { data: passwords });
