# Architecture

Static app: Vanilla JS (ES modules), IndexedDB, Sass + Bootstrap 5.3 (CSS only).

```
src/js/
  domain/    pure logic and the single validation schema
  data/      IndexedDB adapter (all, commit); memory adapter for tests
  services/  use cases and backup
  ui/        DOM helpers, forms, rows, pages
  i18n/      all text and guide topics, [Arabic, English]
  main.js    composition root
```

- `ui → services → data`; `domain` has no I/O.
- `commit(ops)` is one transaction: linked changes are atomic.
- Elapsed time, streaks and report totals are derived, never stored.
- One active session; a check across tabs is not transactional.
- Build: esbuild + sass + rtlcss → `dist/`.
