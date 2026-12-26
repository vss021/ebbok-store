// These mirror the server's zod rules for quick feedback. The server still decides.
export const required = (label) => (value) => (String(value).trim() ? '' : `${label} is required`);

export const newPassword = (value) => {
  if (value.length < 8) return 'Use at least 8 characters';
  return new TextEncoder().encode(value).length > 72 ? 'Use at most 72 characters' : '';
};

export const email = (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address');
export const address = (value) => (value.trim().length >= 5 ? '' : 'Enter your full delivery address');
export const userName = (value) => (value.trim().length >= 3 ? '' : 'Use at least 3 characters');

export const imageUrl = (value) =>
  /^(https?:\/\/\S+|\/[^/\\]\S*)$/.test(value.trim()) ? '' : 'Enter a link that starts with http:// or https://';

export const price = (value) => {
  if (String(value).trim() === '' || !Number.isFinite(Number(value))) return 'Enter a price';
  if (Number(value) < 0) return 'Price cannot be negative';
  return /^\d*(\.\d{1,2})?$/.test(String(value).trim()) ? '' : 'Use at most 2 decimals';
};
