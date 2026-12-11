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

The Next.js build configuration generates WebP artwork from the original PNGs and refreshes the dated BTC/USD build snapshot. Browser sessions request a fresh public Coinbase spot quote on load and every five minutes. A failed quote request keeps the newest valid cached or build quote, visibly labeled with its retrieval time. No API key or paid service is required. Item USD prices remain illustrative catalog estimates.

## Publishing

Repository Settings → Pages → Source must be **GitHub Actions**. Pushing to `main` runs `.github/workflows/pages.yml`: install locked dependencies, run tests, lint and type checking, build, check exported routes and assets, upload `out/`, then deploy to the `github-pages` environment. Pull requests run all checks without publishing. `workflow_dispatch` supports manual redeployment.

The public address is https://guilhermealbert.github.io/satoshi-dreams/.

## Catalog edits

Edit `data/catalog.ts` for item copy, illustrative USD estimates, statistics, translations and related artwork. The original `priceBtc` field records the legacy reference; displayed prices are derived from `priceUsd` and the attempt’s fixed quote, rounded to integer satoshis. Add smaller purchases in `data/small-dreams.ts`. Category counts are calculated from available items. Add a PNG to `public/images/optimized/` and its basename to the artwork list in `next.config.ts` to generate an optimized WebP. Every item needs all three translations and a unique slug.

Challenges are stored at `satoshi-dreams.challenge.v2` on the browser’s origin. Legacy bookmarks at `satoshi-dreams.collection` migrate to single-quantity purchases. Shared links contain a validated versioned payload with catalog slugs, integer quantities, the quote and completion state; opening a link previews it without overwriting the visitor’s attempt. Imports require confirmation when an existing collection would be replaced. Quantities use integer-satoshi arithmetic and cannot grow beyond the balance. Explicit quote refresh can put an existing collection over budget; the UI then asks the visitor to reduce purchases. Clearing site data removes the local collection. Browser storage failures fall back to the current tab's memory.

## Identity and accessibility

The hooded mark uses the illustrated `satoshi-hood.png` through `ui/components/hood-mark`; 64px and 180px PNG variants provide the favicon and Apple icon. Fonts in `app/fonts/` are served locally through `next/font/local`, with their original SIL licenses included. Native dialogs provide modal focus containment and Escape handling. The shopping bag appears as a floating summary on desktop and a bottom sheet on mobile, with safe-area spacing, reduced-motion support and page padding to keep content reachable.

The theme follows the system unless the visitor saves a light or dark choice. The header's language and theme menus support keyboard navigation, Escape, outside-click dismissal and focus return. Language selection still preserves routes, filters and collection state.

Collection images are generated locally with all purchases, illustrations, quantities, expenditure, remaining balance and the attempt's fixed quote. The preview prepares a PNG before the visitor invokes native file sharing. Browsers without image-file sharing receive an explicit download fallback; link, X and WhatsApp controls continue sharing the collection URL. A changed collection invalidates and regenerates its preview. Generation is bounded to 50 distinct purchases with small decoded thumbnails.

The catalog's 35 absurd additions are defined in `data/absurd-dreams.ts`, including quantities per pack and all three translations. Their illustrative PNGs use the `art-` prefix and are optimized automatically during builds. The About image has its own new high-resolution asset path. See [artwork expansion](artwork-expansion.md) for the shared visual direction and prompts.
