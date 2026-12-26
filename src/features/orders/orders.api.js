import { request } from '../../lib/api.js';

export const placeOrder = (expectedTotal) => request('post', '/order/place-order', { data: { expectedTotal } });
export const listMyOrders = (params, signal) => request('get', '/order/my-orders', { params, signal });
export const listAllOrders = (params, signal) => request('get', '/order/all-order', { params, signal });
export const cancelOrder = (id) => request('put', `/order/cancel/${id}`);
export const setOrderStatus = ({ id, status }) => request('put', `/order/order-status/${id}`, { data: { status } });
