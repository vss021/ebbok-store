const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatPrice = (value) => (Number.isFinite(value) ? money.format(value) : 'Price not recorded');
export const formatDate = (value) => date.format(new Date(value));
export const countOf = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`;

/** Adds in cents so 0.1 + 0.2 stays 0.3 and matches the server's total. */
export const totalOf = (books) => books.reduce((sum, book) => sum + Math.round(book.price * 100), 0) / 100;
