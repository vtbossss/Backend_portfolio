# src/lib/

Framework-agnostic helpers and site configuration. No JSX.

| File | Purpose |
| --- | --- |
| `site.ts` | Name, URL, email, links, location, nav. Edit here to change contact details site-wide |
| `metadata.ts` | `rootMetadata` and `pageMetadata()` |
| `products.ts` | Getters over `content/products.ts` (sorted list, by slug, current product, `getLedger`, `getProgress`) |
| `commands.ts` | Builds the Cmd+K command list from nav, products and links. Add `keywords` for alternate search terms |
| `product-status.ts` | Status labels, meanings, active/inactive |
| `constants.ts` | `PRODUCT_GOAL` (12) |
| `format.ts` | UTC-safe date formatting (stable between build and browser) |
| `cn.ts` | Class-name joiner |

Adding a new product status: update `ProductStatus` in `content/types.ts` and `statusMeta` here. TypeScript will flag anything missed.
