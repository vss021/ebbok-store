import { NotFoundPage } from '../pages/NotFoundPage.jsx';
import { GuestOnly, RequireRole } from './guards.jsx';
import { Layout } from './Layout.jsx';
import { RouteError } from './RouteError.jsx';

const page = (load) => async () => ({ Component: (await load()).default });

export const routes = [
  {
    element: <Layout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <div className="min-h-dvh" />,
    children: [
      { path: '/', lazy: page(() => import('../pages/HomePage.jsx')) },
      { path: '/all-books', lazy: page(() => import('../pages/AllBooksPage.jsx')) },
      { path: '/view-book-details/:bookid', lazy: page(() => import('../pages/BookDetailsPage.jsx')) },
      { path: '/about-us', lazy: page(() => import('../pages/AboutPage.jsx')) },
      {
        element: <GuestOnly />,
        children: [
          { path: '/login', lazy: page(() => import('../pages/LoginPage.jsx')) },
          { path: '/sign-up', lazy: page(() => import('../pages/SignUpPage.jsx')) },
        ],
      },
      {
        element: <RequireRole role="user" />,
        children: [{ path: '/cart', lazy: page(() => import('../pages/CartPage.jsx')) }],
      },
      {
        element: <RequireRole />,
        children: [
          {
            path: '/profile',
            lazy: page(() => import('../pages/ProfileLayout.jsx')),
            children: [
              { index: true, lazy: page(() => import('../pages/ProfileHome.jsx')) },
              { path: 'setting', lazy: page(() => import('../pages/SettingsPage.jsx')) },
              {
                element: <RequireRole role="user" />,
                children: [{ path: 'orderhistory', lazy: page(() => import('../pages/OrderHistoryPage.jsx')) }],
              },
              {
                element: <RequireRole role="admin" />,
                children: [
                  { path: 'add-book', lazy: page(() => import('../pages/AddBookPage.jsx')) },
                  { path: 'update-book/:bookid', lazy: page(() => import('../pages/UpdateBookPage.jsx')) },
                ],
              },
            ],
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
