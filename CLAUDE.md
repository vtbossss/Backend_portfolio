# Claude context (repository root)

Read these first. They are imported so they reload every session and after compaction.

@AGENTS.md
@backend-portfolio/AGENTS.md
@backend-portfolio/docs/STATE.md

## Keeping context current (required)

1. At the start of work, read the imported files above, then the `AGENTS.md` of any directory you edit.
2. After any change (code, content, config, decision, owner answer, git/deploy step), update `backend-portfolio/docs/STATE.md` in the same turn: snapshot, decisions, waiting-on-owner, next steps. Bump "Last updated".
3. If structure, conventions or schemas changed, update the relevant `AGENTS.md` and `docs/*.md` too.
4. Put long history in `docs/roadmap.md`, never in `STATE.md`. Keep `STATE.md` under ~80 lines.
5. Never end a turn that changed something without STATE.md reflecting it.
