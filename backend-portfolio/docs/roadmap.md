# Roadmap and session log

Long-form history. For current state see `STATE.md` (always loaded). Source brief: `../../plan.md`. Update this file at the end of each session.

## Done (branch `redesign`)

- Audited the CRA site; migrated to Next.js 16 + TS + Tailwind 4, in place.
- Typed content layer; 7 old projects migrated; `products` empty.
- Pages: `/`, `/products`, `/products/[slug]`, `/experience`, `/projects`, `/about`, `/now`, 404, error, sitemap, robots, OG image.
- Docs and per-directory `AGENTS.md`.
- Verified: `npm run check` passes; screenshots reviewed (home, experience; desktop and 500px).
- Verified a sample product renders through the full path (temporary, reverted).

## Design pass 2 (done)

Warm ink/paper palette with orange accent and green for live; serif accent word; hero 12-month ledger; page rules, ticks and section indexes; row spotlight; Cmd+K menu. Screenshotted dark and light home, dark `/products`. Verified ledger fill with temporary demo products (reverted).

## Pass 3: UX and verification (done)

Theme toggle (system/light/dark, persisted, no flash); audience strip on home; key facts + theme jump links on `/experience`; "Next" page links; copy-email with confirmation and subject-prefilled mailto; RSS; "Email me / RSS" in the empty state; ≥44px mobile tap targets; mobile menu scroll lock + Esc; print styles; command-menu keywords.

Analytics: `@vercel/analytics` added (Vercel Analytics chosen over Plausible: cookieless, no extra account).

Verified in real Chrome (Playwright + axe-core, run from outside the repo, production build): 0 axe violations (wcag2a/aa, 2.1aa, best-practice) on 6 pages + 404, light and dark, desktop (1280) and mobile (390); 0 console errors; no horizontal overflow; 7 internal link targets OK; Cmd+K search/navigate/Esc; theme persistence across reload; copy-email incl. clipboard contents; print hides header and forces light; mobile menu open/close. Found and fixed: heading order on `/projects`, undersized tap targets, command search missing "experience".

## Pass 4: Repplier (done, unpublished)

Added `/repplier`, `/repplier/privacy`, `/repplier/terms` from the owner's brief (facts used verbatim, nothing added about customers/approval/metrics), and Repplier as product #1 (`building`, M01, current product). `/products/repplier` shows a "Learn more" button to `/repplier`. Verified: build passes (17 static pages), axe 0 violations (light/dark, desktop/mobile), 11 internal link targets OK, no new console errors (only the expected local 404 for the Vercel Analytics script). Not claimed on the site: Groq Zero Data Retention (owner must confirm it first).

## Needs the owner

- [ ] **Sign-off on experience wording** (`content/experience.ts`). Included from the brief: "~5×" async logging gain; "CI/CD workflows for ML platform tooling" and "Streamlit-based CLI" are generic paraphrases of the named internal tools.
- [ ] **About copy** is a factual first draft: rewrite in own voice.
- [ ] **`now.learning`** is empty. Add what you're learning.
- [ ] **Currently building:** placeholder until the first product is chosen.
- [ ] Resume: still a Google Drive link. Swap `site.links.resume` for `/resume.pdf` once hosted.
- [ ] Vercel: enable Analytics (Project → Analytics → Enable) so the installed `@vercel/analytics` starts reporting.
- [ ] Vercel: switch Framework Preset to Next.js, then check the preview (see `deployment.md`).
- [ ] Old `README.md` at repo root mentions the live URL; update when `vtbossss.com` is the canonical domain.

## Not yet verified

- Layout with real products (only tested with temporary demo data).
- Visual review of every page in light mode (axe passes; not all screenshotted).
- Lighthouse performance run on the Vercel preview.
- Preview deploy on Vercel.

## Later (only with real content)

`/writing` with MDX case studies, cross-product build-in-public timeline, theme toggle, `/uses`, product logos.
