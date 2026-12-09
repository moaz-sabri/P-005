# Changelog

## [Unreleased]
### Added
- حساب اختياري عبر TAM للمزامنة بين الأجهزة: التطبيق يعمل كاملاً بلا حساب كما كان.
  - الخادم (Foundation full-stack): `AuthService` (دخول TAM، تجديد بقفل `claimRenewal`)، `SyncService` (آخر تعديل يفوز، حدود الخطة في `PlanLimits`)، جدولا `users` و`records`.
  - العميل: `outbox` يسجّل كل تغيير في المعاملة نفسها؛ أول دخول يضيف البيانات المحلية للحساب دون أن يطغى على ما فيه؛ قسم «الحساب والمزامنة» في الإعدادات.
- IndexedDB الإصدار 2: مخزنا `outbox` و`sync`.
### Changed
- الدخول والمزامنة صارا وحدة Foundation `tam-sync` (Standard 2.4.0): حُذفت `services/sync.js` و`services/account.js` المكررة، والمخازن المتزامنة في `app/Config/sync.php`.
- `frontend` → `full-stack` (Foundation 2.3.0): البناء في `public/`، وقشرة الصفحة `templates/pages/index.twig` بدل `src/index.html`.
- Foundation Standard 2.2.0: `npm run package` يبني زيب النشر.
- Foundation Standard v2: `src/js/data/` → `src/js/repositories/`, icons → `public/icons/`, translations → `src/i18n/{ar,en}.json`.
- Shared Foundation modules for i18n, theme and the service worker (`src/js/foundation/`); managed build, serve and check scripts.
- Docker: `node-005` + `web-005` on port 8005. Removed `start.bat`, `start.sh`, `Dockerfile`.

## 2.0.0 — 2026-11-30

إعادة بناء كاملة تدمج Notes (1.3) مع Tasker.

### Added
- مهام ومهام فرعية، جلسات حرة ومجدولة، قوالب، ملاحظات، عادات، تقارير.

- إدخال مبسط: أزرار جاهزة للمدة والموعد، وعنوان اختياري للجلسات والملاحظات، والمهمة الجديدة لليوم افتراضياً.

- PWA: يعمل دون إنترنت وقابل للتثبيت مع اختصارات، وداخل مجلد فرعي.
- بيانات تجريبية، تصدير CSV محمي من الصيغ، نسخ تلقائي إلى ملف (Chromium).

- دليل مدمج وأسئلة وعلامات «؟».
- العنوان وأزرار الإضافة على سطر واحد، وأيقونات خطية.
- `start.bat` و`start.sh`، وصورة Docker للخادم، ودليل المطورين.

### Removed
- المزامنة وخادم PHP/SQLite، كانبان، الصفحات المستقلة، المرفقات والتسجيل الصوتي، المشاركة، شاشة التعريف، Webpack.

### Breaking
- قاعدة بيانات جديدة (`notes-app`). لا تُستورد بيانات ولا نسخ الإصدارات 1.x. القواعد القديمة لا تُلمس.
