# Development and GitHub Pages

Use Node.js 24 or later.

```sh
npm ci
npm run dev
```

The app exports static HTML. GitHub Pages does not run a Next.js server. Every locale and item route is generated at build time, including entry pages that select a language from the browser preference and a saved explicit choice.

## Production checks

```sh
npm test
npm run lint
npm run typecheck
NEXT_PUBLIC_BASE_PATH=/satoshi-dreams NEXT_PUBLIC_SITE_URL=https://guilhermealbert.github.io/satoshi-dreams npm run build
NEXT_PUBLIC_BASE_PATH=/satoshi-dreams npm run verify:export
NEXT_PUBLIC_BASE_PATH=/satoshi-dreams npm start
```

Open `http://localhost:3000/satoshi-dreams/`. Use `PORT` to choose a different preview port. For a root-hosted site, omit `NEXT_PUBLIC_BASE_PATH` and set `NEXT_PUBLIC_SITE_URL` to its origin. The base path is compiled into the app and must be rebuilt when changed.

The `prebuild` script generates WebP artwork from the original PNGs and refreshes the dated BTC/USD build snapshot. Browser sessions request a fresh public Coinbase spot quote on load and every five minutes. A failed quote request keeps the newest valid cached or build quote, visibly labeled with its retrieval time. No API key or paid service is required. Item USD prices remain illustrative catalog estimates.

## Publishing

Repository Settings → Pages → Source must be **GitHub Actions**. Pushing to `main` runs `.github/workflows/pages.yml`: install locked dependencies, run tests, lint and type checking, build, check exported routes and assets, upload `out/`, then deploy to the `github-pages` environment. Pull requests run all checks without publishing. `workflow_dispatch` supports manual redeployment.

The public address is https://guilhermealbert.github.io/satoshi-dreams/.

## Catalog edits

Edit `data/catalog.ts` for item copy, illustrative USD estimates, statistics, translations and related artwork. The original `priceBtc` field records the legacy reference; displayed prices are always derived from `priceUsd` and the shared quote. Category counts are calculated from available items. Add a PNG to `public/images/optimized/` and its basename to `scripts/prepare-images.mjs` to generate an optimized WebP. Every item needs all three translations and a unique slug.

Collections are stored at `satoshi-dreams.collection` on the browser's origin. Shared links contain only validated catalog slugs, preserve language and do not require an account. Clearing site data removes the local collection. Browser storage failures fall back to the current tab's memory.
