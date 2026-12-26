export const THEME_KEY = 'ebookstore-theme';
export const BOOKS_PER_PAGE = 12;
export const ORDERS_PER_PAGE = 20;

// Must match ORDER_STATUSES in the server's order model.
export const ORDER_STATUSES = ['Order Placed', 'Out For Delivery', 'Delivered', 'Canceled'];
export const ORDER_PLACED = 'Order Placed';
export const ORDER_CANCELED = 'Canceled';

export const BOOK_SORTS = [
  { value: 'newest', label: 'Recently added' },
  { value: 'title', label: 'Title, A to Z' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
];
