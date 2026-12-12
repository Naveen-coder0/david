# Brownwest Originals

Responsive director and producer portfolio built with **React 19**, **TypeScript**, **React Router**, and **Vite** with build-time static site generation (SSG).

## Commands

- **Development server (HMR):** `npm run dev` (`http://127.0.0.1:5173`)
- **Production build (typecheck + client bundle + SSR prerender to `dist/`):** `npm run build`
- **Production preview server:** `npm run preview` (`http://127.0.0.1:4173`)
- **Tests (Vitest + Testing Library):** `npm test`
- **Lint (ESLint):** `npm run lint`
- **Typecheck (TypeScript):** `npm run typecheck`

## Project Structure

- `src/data/films.ts`: Typed studio metadata, 7 films, YouTube IDs, focal points, and intrinsic WebP dimensions.
- `src/pages/`: `GalleryPage` (Director & Producer views), `AboutPage` (`/about`), and `ProjectPage` (`/<slug>`).
- `src/components/`: `Header` (desktop + accessible mobile drawer), `FilmTile`, `PageLoader`, and `RouteProgress`.
- `src/hooks/`: `useReveal` (`IntersectionObserver` scroll/entrance animations) and `useReducedMotion`.
- `src/lib/seo.ts`: Per-route metadata, OpenGraph tags, and `VideoObject` JSON-LD generator.
- `scripts/prerender.mjs`: Renders static HTML into `dist/` for `/`, `/producer`, `/about`, and every film route, plus `404.html`.
- `public/assets/`: Self-hosted `Bebas Neue` and `Alegreya Sans` fonts, WebP stills, SVG icon, and Cloudflare/Netlify cache `_headers`.
- `vercel.json`: Clean URL routing and immutable `/assets/` cache headers for Vercel deployment.

## Updating the Portfolio

1. Add or edit films in `src/data/films.ts` (keep each `slug` unique and add WebP stills to `public/assets/stills/`).
2. Run `npm test` to verify all referenced stills exist and match `STILL_DIMENSIONS`.
3. Run `npm run build` to typecheck and regenerate `dist/`.
