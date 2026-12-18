# Content guide

All content is typed data in `src/content/`. Run `npm run check` after editing; type errors tell you what is missing.

## Add a product (≈ 3 minutes)

1. Optional: add screenshots to `public/images/products/<slug>/`.
2. Append to `src/content/products.ts`:

```ts
{
  slug: "reviewpilot",                 // becomes /products/reviewpilot
  name: "ReviewPilot",
  tagline: "One line, shown in the directory.",
  description: "Short paragraph.",
  problem: "The problem, in plain words.",
  audience: "Who it is for.",
  status: "exploring",                 // exploring | validating | building | beta | launched | paused | archived
  month: 1,                            // position in the 12-month challenge
  url: "https://reviewpilot.vtbossss.com",   // omit until public. Can be any domain
  repoUrl: "https://github.com/vtbossss/…", // omit if private
  stack: ["Next.js", "Postgres"],
  // optional: logo, launchDate, screenshots, pricing, changelog, lessons, traction
}
```

3. To make it the featured one on the home page and `/now`, set `currentProductSlug` in `src/content/now.ts` and bump `updatedOn`.
4. `npm run check`, commit, push.

## Change a product's status

Edit its `status`. Everything else (badge, tracker, "currently building", archive) follows. When launching, add `launchDate`. When pausing or archiving, fill `lessons`.

## Add a changelog entry / launch announcement

Add to the product's `changelog` array: `{ date: "2026-02-10", title: "Public beta", body: "optional" }`. Entries display newest first.

## Add screenshots

```ts
screenshots: [{ src: "/images/products/reviewpilot/home.png", alt: "Dashboard", width: 2400, height: 1500 }]
```

## Traction (users, revenue)

Only verified numbers, always dated:
`traction: [{ label: "Paying customers", value: "3", verifiedOn: "2026-03-01" }]`.

## Product explainer pages (Repplier pattern)

A product that needs public explainer/legal pages (e.g. for an API-access review) gets routes under `src/app/<slug>/` and its copy in `src/content/<slug>.ts`, typed as `ProductSiteContent`. Reuse `components/repplier/*` (`LegalPage`, `NumberedSteps`, `BulletList`, `SupportContact`). Set the product's `url` to the path (`/repplier`); the product page then shows "Learn more" until the status is `beta` or `launched`, when it becomes "Visit product". Add the new paths to `app/sitemap.ts`.

## RSS

`/rss.xml` is generated from each product's `launchDate` and `changelog`. Nothing to maintain; it is empty until products exist.

## Add a project

Add an entry to `src/content/projects.ts` and drop the screenshot in `public/images/projects/<slug>.png`. Projects are non-commercial experiments; anything with users in mind is a product.

## Update `/now`

Edit `src/content/now.ts`: `learning`, `atWork`, `updatedOn`. Empty arrays hide their block.

## Contact details, links, location

`src/lib/site.ts`.

## Experience

`src/content/experience.ts`. Keep it high-level and non-confidential.

## Environment variables

None required.
