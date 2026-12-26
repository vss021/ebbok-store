# EBookStore client

The storefront for EBookStore: browse books in several languages, keep favourites, fill a cart, place and cancel orders, and run the shop as an admin. The API lives in [ebook-store-apis](https://github.com/vss021/ebook-store-apis).

React 18, Vite, Tailwind CSS 3, TanStack Query, React Router, axios.

Live: [store-eight-tan.vercel.app](https://store-eight-tan.vercel.app/)

## Features

- **Everyone:** newest books on the home shelf, search by title or author, language and price filters, sorting, pages, book details, light and dark themes.
- **Readers:** favourites, cart, orders, cancelling an order until it is out for delivery, delivery address, change password.
- **Admins:** add, edit and delete books, see every order with its delivery details, set an order's status.

No payment is taken. Placing an order only sends it to the store.

## Setup

Needs Node 22.12 or newer and the API running on port 5000.

```sh
npm install
cp .env.example .env   # optional, the defaults work locally
npm run dev            # http://localhost:5173
```

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `/api/v1` | API address, fixed at build time. Use the full address when the API is on another domain. |
| `API_PROXY_TARGET` | `http://localhost:5000` | Where `dev` and `preview` send `/api`. |

| Script | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the build |
| `npm run lint` / `npm test` | ESLint / Vitest |

## Deploying

The session is an httpOnly cookie, so the site and the API work best on one origin. On Vercel, `vercel.json` forwards `/api/*` to the API on Render; change the address there if the API moves, and keep `VITE_API_URL=/api/v1`. Otherwise set `VITE_API_URL` to the API's full address and `COOKIE_SAMESITE=none` on the server. Browsers that block third-party cookies will then not keep people signed in.

## Structure

```
src/
  app/          router, guards, layout
  pages/        one file per page, combines features
  features/     auth, books, cart, favorites, orders: API calls, query hooks, own components
  components/   ui (buttons, fields, dialogs, states), book (covers, shelves), layout
  lib/          axios client, query client, form, theme and formatting helpers
  index.css     colour tokens for both themes
public/covers/  covers of the sample books
tests/
```

Server data stays in TanStack Query. The server decides who is signed in and what they may do. The guards here only choose what to show.
