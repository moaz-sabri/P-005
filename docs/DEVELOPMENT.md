# دليل المطورين — Developer guide

## Setup
Node.js 20+.
```bash
npm ci
npm run dev    # build once, serve http://127.0.0.1:8005
npm test       # eslint + logic and translation tests
npm run build  # dist/
```
There is no watch mode: rebuild and reload after a change. With the service worker installed you may need to reload twice (or tick "Update on reload" in DevTools).

## Layout
See [ARCHITECTURE.md](ARCHITECTURE.md).

## Common changes
**Add a field to a record**
1. Add it to its schema in `src/js/domain/schema.js`.
2. Give it a default where records are created (`ui/forms.js`, `services/demo.js`).
3. `clean()` rejects invalid values, so old records and backups must still pass: either accept a missing value in the validator, or migrate in `repositories/idb.js` and bump the backup `version`.

**Add a record type**: add a schema (a new IndexedDB store needs a version bump and an upgrade step in `repositories/idb.js`), a use case in `services/`, a form, a row and a page. Backup picks up the store automatically.

**Add a page**: create `ui/pages/<name>.js` returning DOM nodes (return `actions(...)` first for title-line buttons), register it in `PAGES`/`TABS`/`TIPS` in `main.js`, add an icon in `ui/icons.js` and strings.

**Text**: only in `src/i18n/ar.json` and `src/i18n/en.json` (same keys; `npm run check` refuses a gap). Guide texts: `help.<topic>.*` and `faq.<n>.*`, structure in `src/js/ui/help-topics.js`.

## Rules
- `ui → services → data`; `domain` has no I/O.
- Never insert user text as HTML (use `h()`).
- No runtime dependencies, no external requests.
- Derived values are computed, never stored.
- Linked changes go in one `commit()`.

## Before a pull request
`npm test && npm run build`, then in the browser: every button and form touched, Arabic and English, light and dark, 360px wide, no console errors.
