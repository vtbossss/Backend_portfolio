# STATE: current project state

> **Always loaded** (imported by `CLAUDE.md`). Keep it short and true. Update it in the same
> change as any work, and before ending any turn that changed something. Long history goes in
> `roadmap.md`; this file is only "where are we right now".

**Last updated:** 2026-12-18 · **By:** Claude (session 1)

## Snapshot

- **Project:** vtbossss.com, Vaibhav Tiwari's engineering portfolio and 12-month product studio. Brief: `/plan.md`.
- **Stack:** Next.js 16 (App Router) · TypeScript strict · Tailwind 4 · static output · Vercel. Analytics via `@vercel/analytics`.
- **Git:** `main` = `redesign` + a merge of the old remote README edit (`08381be`), **pushed to origin on 2026-12-18 → production deploy triggered on Vercel** (further push `4a80d53` added the Mozo Momos link). `redesign` also on origin. Auth for pushes now works from Claude's shell (an earlier failure was a stale credential). `wip/3d-hero` (local only) holds the parked 3D hero. Any commit after `4a80d53` may be unpushed.
- **Dev server:** `npm run dev` in `backend-portfolio/` → http://localhost:3000 (may be running from a previous turn; check before starting another).
- **Health:** `npm run check` (typecheck + lint + build) passes. Axe a11y: 0 violations on all pages, light/dark, desktop/mobile.

## What exists

Routes: `/`, `/products`, `/products/[slug]`, `/experience`, `/projects`, `/about`, `/now`, 404, error, `/rss.xml`, sitemap, robots, OG image.
Features: theme toggle (system/light/dark), Cmd+K menu, 12-month ledger, audience strip, copy-email, "Next" page links, print styles.
Content (`src/content/`): `products.ts` has **Repplier** (status `building`, month 1; AI copilot drafting Google-review replies, first business Mozo Momos, Bhopal); `now.ts` points at it; 7 projects migrated; experience from the brief; `repplier.ts` holds the public Repplier page copy.
Repplier pages: `/repplier`, `/repplier/privacy`, `/repplier/terms` (for the owner's Google Business Profile API access application). Product page `/products/repplier`. Pages state the owner's scope wording (2026-12-18): sole owner/manager of the Mozo Momos profile, one profile only today, no other businesses, owner approves every reply; may later offer to other businesses via per-owner OAuth, applying for any extra Google access first; APIs named: Account Management, Business Information, Business Profile Reviews. Keep all pages consistent with this. Hero links "Mozo Momos" to the owner's Google share link (`firstBusinessUrl`; resolves to a Google page for "Mozo Momos"; owner to confirm it lands on the Maps profile).

## Decisions (do not relitigate without the owner)

- Next.js migration in place (not a new repo). Typed TS content, no CMS/DB/auth/admin.
- Palette: warm ink/paper, orange accent, green = live. Serif italic accent word per heading. No gradients except hover spotlight.
- Analytics: Vercel Analytics (free Hobby tier). Plausible/Umami rejected for now.
- No `/writing`, `/uses`, build-in-public page yet: wait for real content.
- Location shown: Bengaluru. Email is public. Resume = Google Drive link (temporary).

## Waiting on the owner

0. **Repplier pages: all owner confirmations received (2026-12-18):** support email `vtbossss@gmail.com`; 30-day purge implemented; Groq Zero Data Retention on (now stated on the pages); Limited Use wording verified; "Building" status and product wording approved. Do not remove these claims from `content/repplier.ts` unless the underlying facts change. Optional: real dashboard screenshot.
1. **Verify the production deploy** (Vercel → Deployments, branch `main`, commit `08381be`). Project Node.js Version must be 26.x (earlier preview failed on discontinued 20.x). If the build fails, the previous production deployment stays live; paste the log. Then check `https://vtbossss.com/repplier`, `/repplier/privacy`, `/repplier/terms` load over HTTPS.
2. Enable Analytics in the Vercel dashboard (Project → Analytics → Enable).
3. Review the preview URL on desktop + phone. (Preview deployments may require Vercel login; Google reviewers need the production URL.)
4. Review wording: `content/experience.ts` (5× claim, generic tool paraphrases), About copy (draft), `now.learning` (empty).

## Next steps (in order)

1. Owner reports the production build result (Claude cannot see Vercel). Fix anything found.
2. Merge to `main` only on owner approval (that is the production deploy).
3. When the first product is chosen: add it per `content-guide.md`, set `now.currentProductSlug`.
4. Once production serves the Repplier pages: owner pastes `https://vtbossss.com/repplier` into Google's Website field and `https://vtbossss.com/repplier/privacy` into the OAuth consent screen (privacy policy link). Owner should also have the domain verified in Google Search Console if Google asks.
5. Later, only with real content: `/writing` (MDX), build-in-public timeline, `/uses`.

## Known gaps

Not tested with real product data; Lighthouse not run (needs preview); not every page screenshotted in light mode.
