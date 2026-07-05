# Product Catalog

Single-page product catalog built for the Frontend Akademija entry task. The app uses React, TypeScript, Vite, React Router, Vitest, and the DummyJSON API.

## Live Demo

https://solution-flax.vercel.app

## Features

- Product list with image, title, price, rating, category, and shortened description
- Product details route at `/products/:id`
- Search by product name with debounce
- Category and price range filters stored in URL query parameters
- Pagination
- Login with DummyJSON auth
- Protected favorites page
- Product request caching and dedupe with TanStack Query
- Loading, empty, and error states
- Skeleton loading cards
- Dark mode
- Responsive mobile-first layout
- Unit and component tests

## Tech Stack

- React 18
- TypeScript 5 with strict mode
- Vite
- React Router 6
- TanStack Query
- Vitest and React Testing Library
- Tailwind CSS

## Project Structure

The source code uses a feature-based structure:

- `src/features/products` - product API, list/detail pages, filters, cards, product types and helpers
- `src/features/auth` - DummyJSON login and auth session storage
- `src/features/favorites` - protected favorites route and saved product state
- `src/features/theme` - light/dark theme state
- `src/shared` - reusable UI components and shared hooks
- `src/lib` - app-level library setup such as the TanStack Query client

## Setup

```bash
npm install
```

Create a local environment file if you want to override the API base URL:

```bash
cp .env.example .env
```

Default API:

```bash
VITE_API_BASE_URL=https://dummyjson.com
```

## Development

```bash
npm run dev
```

Demo login:

```text
Username: emilys
Password: emilyspass
```

## Tests

```bash
npm run test:run
```

## Build

```bash
npm run build
```

## API Sources

- Products: `https://dummyjson.com/products`
- Categories: `https://dummyjson.com/products/categories`
- Search: `https://dummyjson.com/products/search?q=`

## AI Assistance

AI assistance was used during development as support for clarifying parts of the task, checking project structure, debugging TypeScript/configuration issues, and improving tests. The implementation decisions, feature selection, and final code review were kept focused on the assignment requirements.

Example prompt:

```text
I am building a React and TypeScript product catalog for a frontend entry task. Help me check the structure, URL filter handling, tests, and possible TypeScript issues while keeping the solution simple and readable.
```
