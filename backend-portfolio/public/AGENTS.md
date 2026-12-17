# public/

Static assets served from `/`.

```
images/
  projects/<slug>.png      personal project screenshots
  products/<slug>/*.png    product screenshots and logos (create when needed)
```

- Reference as `/images/...` and render with `next/image` (it resizes and converts to AVIF/WebP).
- Name files after the content `slug`, kebab-case.
- Give every image explicit `width` and `height` in content to avoid layout shift.
- Favicon lives at `src/app/favicon.ico`, not here. OG image is generated in `src/app/opengraph-image.tsx`.
