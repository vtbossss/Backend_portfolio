# src/app/

Next.js App Router. One folder per route; pages are thin: compose components, set metadata.

| Route | File | Notes |
| --- | --- | --- |
| `/` | `page.tsx` | Hero, Currently building, Engineering, Projects, Contact |
| `/products` | `products/page.tsx` | Directory, reads `lib/products.ts` |
| `/products/[slug]` | `products/[slug]/page.tsx` | SSG from content; `dynamicParams = false` |
| `/experience` | `experience/page.tsx` | Target work by theme |
| `/projects` | `projects/page.tsx` | Personal projects (not products) |
| `/about`, `/now` | | |
| `/repplier`, `/repplier/privacy`, `/repplier/terms` | `repplier/` | Public explainer + legal pages for Google API access review. Own `layout.tsx` (sub-nav + legal footer). Content from `content/repplier.ts` |
| `not-found.tsx`, `error.tsx` | | 404 and error boundary |
| `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `rss.xml/route.ts` | | Generated at build |

Every content page should end with `<PageEnd>` pointing at the next logical page.

Rules:
- Every page exports `metadata` via `pageMetadata()` from `lib/metadata.ts` and renders exactly one `h1` (`PageHeader`, or the hero on `/`).
- No data fetching. Everything comes from `src/content` at build time.
- New top-level route: add it to `nav` in `lib/site.ts` (sitemap reads it) and to the table above.
- Theme colours live in `globals.css` as CSS variables. Do not hardcode hex values in components.
- No `loading.tsx`: pages are static, so there is nothing to wait on.
