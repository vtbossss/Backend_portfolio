# STATE: current project state

> **Always loaded** (imported by `CLAUDE.md`). Keep it short and true. Update it in the same
> change as any work, and before ending any turn that changed something. Long history goes in
> `roadmap.md`; this file is only "where are we right now".

**Last updated:** 2026-12-18 · **By:** Claude (session 1)

## Snapshot

- **Project:** vtbossss.com, Vaibhav Tiwari's engineering portfolio and 12-month product studio. Brief: `/plan.md`.
- **Stack:** Next.js 16 (App Router) · TypeScript strict · Tailwind 4 · static output · Vercel. Analytics via `@vercel/analytics`.
- **Git:** branch `redesign` (2 commits ahead of `main`: `fe6404a` redesign, `f92e58c` analytics). **Not pushed.** `main` is production (auto-deploys on push). `wip/3d-hero` holds the parked 3D hero.
- **Dev server:** `npm run dev` in `backend-portfolio/` → http://localhost:3000 (may be running from a previous turn; check before starting another).
- **Health:** `npm run check` (typecheck + lint + build) passes. Axe a11y: 0 violations on all pages, light/dark, desktop/mobile.

## What exists

Routes: `/`, `/products`, `/products/[slug]`, `/experience`, `/projects`, `/about`, `/now`, 404, error, `/rss.xml`, sitemap, robots, OG image.
Features: theme toggle (system/light/dark), Cmd+K menu, 12-month ledger, audience strip, copy-email, "Next" page links, print styles.
Content (`src/content/`): `products.ts` **empty on purpose**; `now.ts` placeholder; 7 projects migrated; experience from the brief.

## Decisions (do not relitigate without the owner)

- Next.js migration in place (not a new repo). Typed TS content, no CMS/DB/auth/admin.
- Palette: warm ink/paper, orange accent, green = live. Serif italic accent word per heading. No gradients except hover spotlight.
- Analytics: Vercel Analytics (free Hobby tier). Plausible/Umami rejected for now.
- No `/writing`, `/uses`, build-in-public page yet: wait for real content.
- Location shown: Bengaluru. Email is public. Resume = Google Drive link (temporary).

## Waiting on the owner

1. In Vercel: set **Framework Preset → Next.js**, clear Output Directory override (was CRA). Confirm Root Directory = `backend-portfolio`. Instructions given in chat. **Status: not yet confirmed done.**
2. Enable Analytics in the Vercel dashboard (Project → Analytics → Enable).
3. Say "push" so `redesign` is pushed and a Vercel preview is built.
4. Review wording: `content/experience.ts` (5× claim, generic tool paraphrases), About copy (draft), `now.learning` (empty).

## Next steps (in order)

1. Owner confirms Vercel preset → push `redesign` → review preview URL → fix anything.
2. Merge to `main` only on owner approval (that is the production deploy).
3. When the first product is chosen: add it per `content-guide.md`, set `now.currentProductSlug`.
4. Later, only with real content: `/writing` (MDX), build-in-public timeline, `/uses`.

## Known gaps

Not tested with real product data; Lighthouse not run (needs preview); not every page screenshotted in light mode.
