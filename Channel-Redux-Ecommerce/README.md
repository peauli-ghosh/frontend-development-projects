# Assignment 12 — E-Commerce Application using Redux Toolkit

**Capitolini** is a responsive, editorial-style storefront inspired by classical museum design. It uses the Fake Store API for product data and Redux Toolkit for application state.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in your terminal (normally http://localhost:5173).

## Build and test

```bash
npm run build
npm test
```

## Assignment requirements covered

- `configureStore()` — centralized Redux store in `src/app/store.js`
- `createSlice()` — products, cart, authentication, orders and preferences slices
- `createAsyncThunk()` — product fetch and simulated checkout request
- `extraReducers` — pending, fulfilled and rejected request states
- `createEntityAdapter()` — normalized product collection
- Memoized selectors — categories, filtered products, cart count, subtotal, discount, tax and total
- Middleware — development action logger and custom persistence middleware
- State persistence — cart, preferences, session and order history stored in localStorage
- Authentication — simulated login/logout and protected checkout, account and order-history routes
- Testing — reducer, selectors and cart calculations covered with Vitest

## Storefront features

- Fetch products from Fake Store API
- Product categories, detail pages, search, sort and maximum-price filter
- Add to cart, update quantities and remove items
- Subtotal, 10% discount for subtotal at least $150, 8% estimated tax and final total
- Simulated sign-in and protected views
- Simulated checkout, order confirmation and order history
- Loading, error, retry and empty states
- Responsive layouts for desktop, tablet and mobile

## Notes

- Login and checkout are simulated for the assignment. No real payment details are collected.
- Product data comes from `https://fakestoreapi.com/products`.
- Cart, preferences, session and order history are persisted in browser localStorage.
- The app uses no API key.

## Structure

```text
Channel-Redux-Ecommerce/
├── src/
│   ├── app/                 # store, middleware, persistence
│   ├── components/          # header, hero, product cards, route guard
│   ├── features/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── orders/
│   │   ├── preferences/
│   │   └── products/
│   ├── pages/
│   ├── test/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
