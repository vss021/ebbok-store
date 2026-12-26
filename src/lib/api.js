import axios from 'axios';
import { API_URL } from '../config/env.js';

export class ApiError extends Error {
  constructor({ message, status = 0, code = 'NETWORK_ERROR', fieldErrors = {} }) {
    super(message);
    this.name = 'ApiError';
    Object.assign(this, { status, code, fieldErrors });
  }
}

// The session lives in an httpOnly cookie, so there is no token for scripts to read or attach.
const client = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 20_000 });

const toApiError = (error) => {
  const { status, data } = error.response ?? {};
  if (!data?.message) {
    return new ApiError({
      status,
      message: status ? 'The store had a problem. Please try again.' : 'We could not reach the store. Check your connection and try again.',
    });
  }
  return new ApiError({ status, code: data.code, message: data.message, fieldErrors: data.errors });
};

/** Resolves to the server's { message, data, pagination } body, or throws an ApiError. */
export async function request(method, url, { data, params, signal } = {}) {
  try {
    const response = await client.request({ method, url, data, params, signal });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    throw toApiError(error);
  }
}
