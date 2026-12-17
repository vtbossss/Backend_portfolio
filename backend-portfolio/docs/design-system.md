# Design system

Direction: restrained, typographic, technical. Linear / Vercel / Resend references, not copies. Dark by default via OS preference, light supported.

## Principles

- Hierarchy through type size and weight, not boxes. Prefer ruled rows (`divide-y`) to cards.
- Warm ink (dark) / paper (light) base. **Signal orange** is the accent and marks the "next / in progress" idea. **Green** (`live`) is reserved for products that are public (beta, launched).
- No gradients, glass or floating shapes. The only gradient is the hover spotlight.
- Motion has three uses: the hero entrance (`.rise`), the pulsing dot on actively-worked products, and the row spotlight. All respect reduced motion or hover capability.

## Signature elements

| Element | Where | Notes |
| --- | --- | --- |
| Serif accent (`ui/accent.tsx`) | One phrase in a page headline | Instrument Serif italic in accent colour. Max one per heading |
| 12-month ledger (`products/product-ledger.tsx`) | Hero and `/products` | Data-driven from `content/products.ts`; first empty slot is "Next" |
| Page rules + ticks (`layout/grid-rules.tsx`, `ui/grid-ticks.tsx`) | Every page, `sm` and up | Decorative, `aria-hidden` |
| Section index (`Section index="01"`) | Home and long pages | Renders `01 / Eyebrow` |
| Spotlight (`ui/spotlight.tsx`) | List rows | Pointer-tracked radial highlight, hover devices only |
| Theme toggle (`layout/theme-toggle.tsx`) | Header | system → light → dark. `data-theme` on `<html>` overrides the OS; an inline script in `layout.tsx` applies the stored value before paint. Colours use `light-dark()` so there is one token set |
| Command menu (`layout/command-menu.tsx`) | Header, `Cmd/Ctrl+K` | Native `<dialog>`; commands from `lib/commands.ts` |

## Tokens (`src/app/globals.css`)

| Token class | Use |
| --- | --- |
| `bg-bg`, `bg-surface` | Page, raised surface |
| `text-fg`, `text-muted`, `text-faint` | Primary, secondary, tertiary text. Faint is for metadata only |
| `border-border`, `border-border-strong` | Hairlines, interactive outlines |
| `text-accent`, `bg-accent`, `bg-accent-soft` | Highlight, in-progress, hover wash |
| `text-live`, `bg-live` | Public product indicator |

Each token is `light-dark(<light>, <dark>)`. Never hardcode colours in components.

## Type

- Sans: Geist. Mono: Geist Mono for eyebrows, dates, tags and statuses. Serif: Instrument Serif italic, accent phrases only.
- Page title `text-4xl sm:text-5xl`, hero `text-5xl sm:text-7xl lg:text-6xl`, section `text-2xl sm:text-3xl`, body 16px, lead `text-lg`.
- Eyebrow: `font-mono text-xs uppercase tracking-widest text-faint`.
- Use `text-balance` on headings and `text-pretty` on paragraphs.

## Layout

- `Container`: `max-w-5xl`, `px-5 sm:px-8`. Sections separated by `border-t` and `py-16 sm:py-20`.
- Two-column rows use `md:grid-cols-[16rem_1fr]` for a consistent label/content split.

## UX conventions

- Every page ends with one `PageEnd` "Next" link (Products → Engineering → Projects → About → Products; Now → Products).
- Interactive targets are ≥ 44px tall on mobile.
- Anything searchable in the command menu gets `keywords` in `lib/commands.ts` (people type "experience", the page is called "Engineering").
- Empty states say what will appear and offer a way to follow (email, RSS).
- Print: header, footer, rules and "Next" links are hidden; colours force light.

## Accessibility checklist

Skip link, `main#main`, one `h1`, `aria-current` on active nav, `aria-expanded` on the mobile menu, focus ring from `:focus-visible`, external links announce "(opens in a new tab)", muted and faint text tuned to ≥ 4.5:1 contrast; command menu is keyboard-operable (arrows, Enter, Esc).
