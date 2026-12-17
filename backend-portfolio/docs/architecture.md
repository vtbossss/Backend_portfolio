# Architecture

## Stack and why

| Choice | Reason |
| --- | --- |
| Next.js 16, App Router | Real routes (`/products/[slug]`), per-page metadata, generated OG image/sitemap/robots, custom 404. All pages prerender to static HTML, so hosting is simple and fast. Zero config on Vercel. |
| TypeScript (strict, `noUncheckedIndexedAccess`) | Content schemas are types, so a malformed product fails the build rather than shipping broken. |
| Tailwind CSS 4 | Tokens as CSS variables (`globals.css`), utilities in markup, no separate stylesheet to maintain. |
| `geist` (fonts) | Geist Sans/Mono via `next/font`: self-hosted, no layout shift, fits the Vercel/Linear aesthetic. |
| Instrument Serif (`next/font/google`) | Accent typeface. Downloaded and self-hosted at build time, so it is not an npm dependency and adds no runtime request. |
| Typed TS content files | Simplest option that lets you add a product in minutes with type-checking. MDX is the planned next step for long-form writing (see below). A CMS, database or auth were rejected: no need. |

Replaced the previous Create React App + three.js stack. Removed: `react-scripts`, `three`, `@react-three/*`, `framer-motion`, `react-icons`, testing-library. Motion is CSS-only. The parked 3D hero is on branch `wip/3d-hero`.

## Runtime dependencies

`next`, `react`, `react-dom`, `geist`. Dev: `typescript`, `eslint`, `eslint-config-next`, `tailwindcss`, `@tailwindcss/postcss`, `postcss`, type packages. Adding another requires a line here saying why.

## Rendering model

Everything is statically generated at build. No API routes, no runtime data, no env vars. `/products/[slug]` uses `generateStaticParams` with `dynamicParams = false`, so unknown slugs 404.

Theme: `light-dark()` tokens + `data-theme` override + a pre-paint inline script (`themeInit` in `app/layout.tsx`). RSS: `app/rss.xml/route.ts`, static, built from launches and changelog entries.

Client components, all small: `layout/theme-toggle.tsx`, `ui/copy-button.tsx`, `layout/nav.tsx` (active link + mobile menu), `layout/command-menu.tsx` (Cmd+K), `ui/spotlight.tsx` (cursor highlight), and `app/error.tsx` (required by Next).

## Data flow

```
src/content/*.ts  ──▶  src/lib/products.ts (getters)  ──▶  components  ──▶  app/ pages
        ▲
   types.ts (schemas)
```

## Product lifecycle in the UI

A product's `status` drives: the badge, whether it counts as "currently building" (`isActive`), and its ledger cell (`ProductLedger`, via `getLedger()`). The ledger uses only entries in `products.ts`, so it cannot overstate progress. `now.currentProductSlug` selects the home-page feature; it is ignored if that product is no longer active.

## Standalone product domains

Products can live on `*.vtbossss.com` or their own domain. The site only links to them via `Product.url`; it does not proxy or host them. Each product is its own repo/Vercel project.

## Planned (not built; add when there is content)

- **`/writing` + case studies:** add `@next/mdx` and `content/writing/*.mdx` with frontmatter. Create the route only with the first real article.
- **Build-in-public timeline:** use `Product.changelog` and `Product.lessons`; a cross-product timeline page can aggregate them.
- **Analytics:** none installed. If wanted, Vercel Analytics (one component) or Plausible (one script tag); record the choice here.
- **Command menu entries for writing:** add articles to `lib/commands.ts` when `/writing` exists.
- **Product logos / screenshots:** fields exist; add assets under `public/images/products/<slug>/`.

## Risks

- Vercel project may be pinned to the "Create React App" preset. See `deployment.md`.
- Stale content is the main long-term risk. `now.updatedOn` is shown publicly: update it monthly.
