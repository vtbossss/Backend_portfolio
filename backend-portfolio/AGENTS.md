# AGENTS.md — vtbossss.com

Personal engineering portfolio and independent product studio for Vaibhav Tiwari.
Next.js (App Router) + TypeScript + Tailwind CSS 4. Fully static. Hosted on Vercel.

Read this file and `docs/STATE.md` (current state, owner-pending items, next steps) first, then the `AGENTS.md` in whichever directory you are editing.
Each directory's file says what lives there, the rules, and where to look next.
`CLAUDE.md` simply includes this file.

## Commands

```bash
npm run dev         # local dev server on :3000
npm run check       # typecheck + lint + production build. Run before every commit.
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
```

## Map

| Path | Purpose | Guide |
| --- | --- | --- |
| `src/app/` | Routes, layout, metadata, sitemap, OG image | `src/app/AGENTS.md` |
| `src/components/` | UI, grouped by feature | `src/components/AGENTS.md` |
| `src/content/` | **All site content as typed data** | `src/content/AGENTS.md` |
| `src/lib/` | Site config, helpers, status logic | `src/lib/AGENTS.md` |
| `public/` | Static assets (images) | `public/AGENTS.md` |
| `docs/` | **STATE (read first)**, architecture, content guide, design system, deployment, roadmap | `docs/AGENTS.md` |

## Non-negotiable rules

1. **Content is data, not JSX.** Add or edit products, projects and experience in `src/content/`. Do not write copy inside components (exceptions: page headers and static page prose).
2. **Never fabricate.** No invented metrics, users, revenue, testimonials, launch statuses, employers, or technologies. If a fact is missing, leave a `TODO(vaibhav)` or ask. A `TractionFact` needs a `verifiedOn` date.
3. **Never expose confidential Target detail.** No internal tool names, URLs, repos, architecture. Keep experience at the level already in `src/content/experience.ts`.
4. **Stay static.** No database, CMS, auth, admin UI, or API routes. Server-side code only where it clearly pays for itself.
5. **Server Components by default.** `"use client"` only for real interactivity (today: `layout/nav.tsx`, `layout/command-menu.tsx`, `layout/theme-toggle.tsx`, `ui/spotlight.tsx`, `ui/copy-button.tsx`, `app/error.tsx`).
6. **No new dependencies** without a reason recorded in `docs/architecture.md`. Currently: `next`, `react`, `react-dom`, `geist`, `@vercel/analytics`.
7. **Strict TypeScript.** No `any`, no `@ts-ignore`, no disabled lint rules to get a build through.
8. **Accessibility is a requirement:** semantic landmarks, one `h1` per page, visible focus, `alt` text, `prefers-reduced-motion` respected.
9. **Keep docs in sync.** If you change structure, a convention or a content schema, update the relevant `AGENTS.md` and `docs/` file in the same change.
10. **Keep `docs/STATE.md` current.** Update it after every change or owner decision, before ending the turn. It is imported by `CLAUDE.md`, so it survives context compaction. Details: root `CLAUDE.md`.

## Workflow

- Work on a branch; `main` deploys to production on push. Open a PR or use the Vercel preview first.
- Run `npm run check` before committing.
- Record progress and open questions in `docs/roadmap.md` so the next session has context.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
