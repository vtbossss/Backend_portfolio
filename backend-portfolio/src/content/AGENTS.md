# src/content/

The only place site content lives. Typed by `types.ts`. Full how-to: `docs/content-guide.md`.

| File | What it holds | Currently |
| --- | --- | --- |
| `products.ts` | The 12-month product challenge | 1 entry: Repplier (`building`, month 1) |
| `now.ts` | Currently-building pointer, learning, work focus | Placeholder |
| `projects.ts` | Personal/academic projects | 7 migrated from the old site |
| `experience.ts` | Roles, education, themes, certifications | From the brief; see roadmap for items needing sign-off |
| `repplier.ts` | Copy for the public Repplier pages (`/repplier`, `/privacy`, `/terms`). Must match real product behaviour; has an owner checklist in its header | Draft |
| `types.ts` | Schemas for all of the above | |

Rules:
- Dates are ISO `YYYY-MM-DD` strings.
- Honesty: only supplied or repository-verified facts. Use `TODO(vaibhav)` for gaps; do not guess.
- Confidentiality: nothing internal to Target (see root `AGENTS.md`).
- Changing a type in `types.ts` means updating every file here plus `docs/content-guide.md`.
