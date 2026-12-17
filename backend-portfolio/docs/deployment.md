# Deployment

Hosted on Vercel. Primary domain: `vtbossss.com` (configured in Vercel, not in code). Previous URL: `backend-portfolio-lime.vercel.app`.

## Flow

- Push to a branch → Vercel builds a **preview** URL. Review there.
- Merge/push to `main` → **production** deploy.

## Settings that must match

| Setting | Value |
| --- | --- |
| Root Directory | `backend-portfolio` |
| Framework Preset | **Next.js** (was Create React App; change it in Project → Settings → Build & Development before merging) |
| Build / Install command | defaults (`next build` / `npm install`) |
| Output directory | default (clear any `build` override) |
| Node | 20.x or newer |
| Environment variables | none required; existing ones are untouched |

If a preview fails with "No Output Directory named build" the preset is still CRA.

## Pre-deploy checklist

```bash
npm run check     # typecheck, lint, production build
```

Then open the preview: all nav links, `/products`, a 404 URL, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`.

## Domain

HTTPS and DNS are handled by Vercel. This repo makes no DNS changes. Canonical URLs use `site.url` in `src/lib/site.ts`.

## Rollback

Vercel → Deployments → previous deployment → "Promote to Production".
