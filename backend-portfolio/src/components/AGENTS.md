# src/components/

Grouped by feature. One component per file, kebab-case filenames, named exports.

| Folder | Contents |
| --- | --- |
| `ui/` | Primitives with no content knowledge: `Container`, `Section`, `PageHeader`, `LinkButton`, `TextLink`, `StatusBadge`, `TagList`, `EmptyState`, `Accent`, `CopyButton` (client), `PageEnd`, `Spotlight` (client), `GridTicks` |
| `layout/` | `SiteHeader`, `SiteFooter`, `Nav` (client), `CommandMenu` (client), `ThemeToggle` (client), `GridRules`, `ContactLinks` |
| `home/` | Sections used only on `/` (incl. `AudienceStrip`) |
| `products/` | `ProductList`, `ProductRow`, `ProductDetail`, `ProductLedger` |
| `projects/` | `ProjectCard` |
| `repplier/` | `LegalPage`, `NumberedSteps`, `BulletList`, `SupportContact` (reusable for other products' explainer pages) |
| `experience/` | `ThemeBlock`, `KeyFacts`, `ThemeJump` |

Rules:
- Reach for an existing `ui/` primitive before writing new markup. Add a new primitive only when used in two or more places.
- Props are typed with the interfaces from `@/content/types`. No inline content strings beyond UI labels.
- Style with Tailwind utilities and the token classes (`text-muted`, `border-border`, `bg-surface`, `text-accent`). Use `cn()` from `@/lib/cn` for conditionals.
- External links: `rel="noopener noreferrer"` and `target="_blank"`. `TextLink` and `LinkButton` handle this.
- Keep files under ~120 lines. Split when a component grows a second responsibility.
