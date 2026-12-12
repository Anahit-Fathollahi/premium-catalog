# atelier. — Premium Product Catalog

A modern product discovery storefront built with the Next.js App Router, TypeScript and Tailwind CSS. This is a portfolio/demo project: product data comes from DummyJSON and checkout is intentionally disabled.

## Live demo

Add your Vercel URL here after deployment.

## Features

- Server-rendered product catalog with URL-driven search, category filtering, sorting and pagination
- Dynamic product detail pages with metadata and related products
- Zod runtime validation for API responses
- Zustand-powered cart and wishlist persisted in local storage
- Responsive, minimal editorial-style UI
- Loading, error and not-found states
- Optimized remote images with `next/image`
- Unit tests with Vitest and browser tests with Playwright
- GitHub Actions CI workflow

## Tech stack

- Next.js 15 App Router / React 19
- TypeScript
- Tailwind CSS
- Zustand
- Zod
- Lucide React
- Vitest, Testing Library and Playwright

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Run browser tests with:

```bash
npx playwright install
npm run e2e
```

## Project structure

```text
src/
  app/          Routes, layouts and route-level states
  components/   Reusable UI and feature components
  lib/          API access and utilities
  stores/       Client-side cart and wishlist state
  types/        Runtime schemas and shared TypeScript types
e2e/            Playwright end-to-end tests
.github/        CI workflow
```

## Architecture notes

- Product listing and product detail data are fetched in Server Components.
- Search, category and sort state are represented in URL search parameters so views are shareable and refresh-safe.
- Cart and wishlist are client-side state because they are user interactions persisted locally for this demo.
- Zod validates external API payloads at runtime; TypeScript types are inferred from schemas.
- `loading.tsx`, `error.tsx` and `not-found.tsx` provide route-level resilience.

## Important demo limitations

- DummyJSON is a public demo API; data is not owned or administered by this app.
- Cart and wishlist are stored in the current browser only.
- Checkout, payments, accounts and order management are not implemented.
- This project is intended as a frontend portfolio demonstration, not a production commerce platform.

## Deployment

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Keep the framework preset as Next.js.
4. Add `NEXT_PUBLIC_SITE_URL` with your production URL (for example `https://your-project.vercel.app`).
5. Deploy.

## License

MIT
