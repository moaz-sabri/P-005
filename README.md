# Notes

**جلسات ومهام وملاحظات وعادات على جهازك. بلا حساب، بلا خادم، بلا تتبع.**

Local-first sessions, tasks, notes and habits. A static PWA: vanilla JS, IndexedDB, Sass, Bootstrap CSS. Arabic (RTL) and English. No account, no server, no tracking.

## ماذا يفعل — Features
- جلسات حرة أو مجدولة أو من قوالب · Free, scheduled and template sessions
- مهام ومهام فرعية وبداية «دقيقتين» · Tasks, subtasks, two-minute start
- ملاحظات (فكرة، مرجع، لاحقاً) · Notes you can come back to
- عادات وسلسلة التزام، وتقارير · Habits, streaks and reports
- يعمل دون إنترنت، قابل للتثبيت، نسخ JSON وCSV · Offline, installable, JSON and CSV export

## التشغيل — Quick start

| الطريقة | الأمر | العنوان |
|---|---|---|
| تطوير — Dev | `npm install && npm run dev` | http://127.0.0.1:8005 |
| Docker | `docker compose up -d` | http://127.0.0.1:8005 |
| نشر — Deploy | `npm ci && npm run build` ← ارفع `dist/` | أي استضافة ثابتة |

الأوامر الموحّدة: `npm run dev` · `npm run build` · `npm test` · `npm run check`.

## بياناتك — Your data
في IndexedDB داخل **هذا المتصفح وهذا العنوان** فقط، **وغير مشفرة**. خذ نسخة احتياطية.
Stored only in this browser, unencrypted. Back it up.

## التوثيق — Docs
- [دليل المستخدم — User guide](docs/USER_GUIDE.md) (ومدمج في التطبيق / also in the app)
- [دليل المطورين — Developer guide](docs/DEVELOPMENT.md) · [Architecture](docs/ARCHITECTURE.md)
- [التشغيل والنشر — Deploy](docs/DEPLOYMENT.md)
- [المساهمة — Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)
- [Roadmap](docs/ROADMAP.md) · [Changelog](CHANGELOG.md)

## License
[AGPL-3.0-or-later](LICENSE) © TAM — Sabri
