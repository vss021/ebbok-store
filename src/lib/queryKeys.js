export const queryKeys = {
  session: ['session'],
  books: ['books'],
  bookList: (filters) => ['books', 'list', filters],
  recentBooks: ['books', 'recent'],
  languages: ['books', 'languages'],
  book: (id) => ['books', 'detail', id],
  cart: ['cart'],
  favorites: ['favorites'],
  orders: ['orders'],
  orderList: (scope, filters) => ['orders', scope, filters],
};

/** Everything that belongs to the signed-in person. */
export const privateKeys = [queryKeys.cart, queryKeys.favorites, queryKeys.orders];
