# Architecture

Static app: Vanilla JS (ES modules), IndexedDB, Sass + Bootstrap 5.3 (CSS only).

```
src/
  i18n/            ar.json, en.json — every text (UI, guide help.*, faq.*)
  js/
    domain/        pure logic and the single validation schema
    repositories/  IndexedDB adapter (all, commit); memory adapter for tests
    services/      use cases and backup
    ui/            DOM helpers, forms, rows, pages; help-topics.js = guide structure
    foundation/    managed by Foundation: i18n, theme, pwa, sw
    i18n.js        translation wiring
    main.js        composition root
  sass/            styles (Bootstrap 5.3)
public/icons/      app icons
```

- `ui → services → repositories`; `domain` has no I/O (Foundation Standard v2).
- `commit(ops)` is one transaction: linked changes are atomic.
- Elapsed time, streaks and report totals are derived, never stored.
- One active session; a check across tabs is not transactional.
- Build: `scripts/build.mjs` (Foundation, esbuild + sass + rtlcss) → `dist/`, configured in `foundation.json`.
