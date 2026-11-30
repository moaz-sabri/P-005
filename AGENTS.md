# AGENTS.md

Local-first static app: sessions, tasks, notes, habits.

- Layers `ui → services → data`; `domain` is pure. Every write goes through `domain/schema.js`.
- Never insert user text as HTML. No runtime dependencies, no external requests.
- All text in `src/js/i18n/`, Arabic and English.
- Verify: `npm test && npm run build`, then click through the app in a browser.
- `git fetch` before changes. No commit, push or `--force` unless asked.
