# src/

Application source. Alias `@/` points here.

Dependency direction (never import upward):

```
app  ─▶  components  ─▶  lib, content (types only for props)
app  ─▶  lib, content
lib  ─▶  content
```

- `content/` imports nothing except its own `types.ts`.
- `lib/` has no React components.
- `components/` receive content through props or call `lib/` getters; they do not import raw content arrays except the small `home/*-preview` sections that read a list directly.
