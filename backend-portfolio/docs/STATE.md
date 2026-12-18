# STATE: current project state

> **Always loaded** (imported by `CLAUDE.md`). Keep it short and true. Update it in the same
> change as any work, and before ending any turn that changed something. Long history goes in
> `roadmap.md`; this file is only "where are we right now".

**Last updated:** 2026-12-18 · **By:** Claude (session 1)

## Snapshot

- **Project:** vtbossss.com, Vaibhav Tiwari's engineering portfolio and 12-month product studio. Brief: `/plan.md`.
- **Stack:** Next.js 16 (App Router) · TypeScript strict · Tailwind 4 · static output · Vercel. Analytics via `@vercel/analytics`.
- **Git:** branch `redesign` **pushed to origin** by the owner (tracks `origin/redesign`; commits `fe6404a` redesign, `f92e58c` analytics, `87b2db0` state docs; later local commits may be unpushed). `main` is production (auto-deploys on push): untouched. `wip/3d-hero` (local only) holds the parked 3D hero. Push needed credentials fix: owner pushed manually; Claude has no working GitHub auth (no `gh`).
- **Dev server:** `npm run dev` in `backend-portfolio/` → http://localhost:3000 (may be running from a previous turn; check before starting another).
- **Health:** `npm run check` (typecheck + lint + build) passes. Axe a11y: 0 violations on all pages, light/dark, desktop/mobile.

## What exists

Routes: `/`, `/products`, `/products/[slug]`, `/experience`, `/projects`, `/about`, `/now`, 404, error, `/rss.xml`, sitemap, robots, OG image.
Features: theme toggle (system/light/dark), Cmd+K menu, 12-month ledger, audience strip, copy-email, "Next" page links, print styles.
Content (`src/content/`): `products.ts` has **Repplier** (status `building`, month 1; AI copilot drafting Google-review replies, first business Mozo Momos, Bhopal); `now.ts` points at it; 7 projects migrated; experience from the brief; `repplier.ts` holds the public Repplier page copy.
Repplier pages: `/repplier`, `/repplier/privacy`, `/repplier/terms` (for the owner's Google Business Profile API access application). Product page `/products/repplier`.

## Decisions (do not relitigate without the owner)

- Next.js migration in place (not a new repo). Typed TS content, no CMS/DB/auth/admin.
- Palette: warm ink/paper, orange accent, green = live. Serif italic accent word per heading. No gradients except hover spotlight.
- Analytics: Vercel Analytics (free Hobby tier). Plausible/Umami rejected for now.
- No `/writing`, `/uses`, build-in-public page yet: wait for real content.
- Location shown: Bengaluru. Email is public. Resume = Google Drive link (temporary).

## Waiting on the owner

0. **Repplier pages (blockers before submitting to Google):** (a) ~~support email~~ DONE: `vtbossss@gmail.com` set in `src/content/repplier.ts` (public on the Repplier pages, by the owner's choice); (b) confirm the 30-day purge is implemented before real Google data is stored; (c) confirm Groq Zero Data Retention (site deliberately does not claim it); (d) verify the Limited Use wording against Google's current policy; (e) confirm "Building" status and the problem/audience wording in `content/products.ts`; (f) optional: real dashboard screenshot. Pages must be live on production (`main`) before pasting URLs into Google's form: preview URLs are behind Vercel auth and unsuitable.

1. Vercel preset → Next.js (owner says **done**). First preview build of `redesign` (commit `87b2db0`) **failed in 2s: project Node.js Version is `20.x`, discontinued.** Owner must set Settings → Build and Deployment → Node.js Version → **26.x**, then Redeploy that deployment. Preview URL pattern: `backend-portfolio-git-redesign-vaibhavs-projects-9b222d7e.vercel.app`. Awaiting the result of the rebuild.
2. Enable Analytics in the Vercel dashboard (Project → Analytics → Enable).
3. Review the preview URL on desktop + phone. (Preview deployments may require Vercel login; Google reviewers need the production URL.)
4. Review wording: `content/experience.ts` (5× claim, generic tool paraphrases), About copy (draft), `now.learning` (empty).

## Next steps (in order)

1. Review the Vercel preview of `redesign` → fix anything (Claude cannot see Vercel; owner reports build result/URL).
2. Merge to `main` only on owner approval (that is the production deploy).
3. When the first product is chosen: add it per `content-guide.md`, set `now.currentProductSlug`.
4. Once Repplier blockers (item 0) are resolved and the owner approves: merge `redesign` → `main` so `vtbossss.com/repplier` and `/repplier/privacy` are public, then paste into Google's form / OAuth consent screen.
5. Later, only with real content: `/writing` (MDX), build-in-public timeline, `/uses`.

## Known gaps

Not tested with real product data; Lighthouse not run (needs preview); not every page screenshotted in light mode.
