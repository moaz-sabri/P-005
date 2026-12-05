# البنية — Notes

## الطبقات

`ui → services → repositories`، و`domain` نقي بلا I/O (Foundation Standard).

| الطبقة | الملفات | الدور |
|---|---|---|
| domain | `src/js/domain/{schema,sessions,habits,reports,dates}.js` | المخطط والتحقق (`clean()`) والحسابات النقية |
| services | `src/js/services/{app,backup,autobackup,export,demo}.js` | حالات الاستخدام: جلسة نشطة واحدة، النسخ والتصدير |
| repositories | `src/js/repositories/{idb,memory}.js` | IndexedDB: `all(store)` و`commit(ops)` ذرّي (memory للاختبارات) |
| ui | `src/js/ui/*.js`، `ui/pages/*.js` | الصفحات والنماذج والصفوف؛ الدليل `ui/help-topics.js` |

## البيانات

IndexedDB باسم `p005`: مخازن السجلات من `STORES` في `domain/schema.js` + `settings` (اللغة والمظهر). الوقت المنقضي والسلاسل والمجاميع محسوبة ولا تُخزَّن. النسخ الاحتياطي JSON بإصدار، والتصدير CSV.

## الإضافات

لا إضافات: المشروع يستعمل Foundation فقط.

## تفاصيل

### Architecture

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
