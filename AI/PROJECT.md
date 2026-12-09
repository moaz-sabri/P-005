# P-005 — Notes

## ما هو
تطبيق Local-First (PWA) للجلسات والمهام والملاحظات والعادات. يعمل كاملاً بلا حساب. الدخول عبر TAM **اختياري** ولغرض واحد: مزامنة البيانات بين أجهزة المستخدم.

## النوع
`full-stack` — راجع `foundation.json`. التخزين الأساسي: IndexedDB في المتصفح. الخادم (PHP + MySQL) يحفظ للحساب: `tam_uid` والاسم والخطة وrefresh token، ونسخة من سجلاته للمزامنة. لا كلمات مرور.

## المجالات
| المجال | الملفات |
|---|---|
| المخطط والتحقق | `src/js/domain/schema.js` — كل كتابة تمر من `clean()` |
| الجلسات / العادات / التقارير | `src/js/domain/{sessions,habits,reports,dates}.js` |
| حالات الاستخدام | `src/js/services/app.js` (جلسة نشطة واحدة) |
| النسخ الاحتياطي والتصدير | `src/js/services/{backup,autobackup,export}.js` |
| التخزين | `src/js/repositories/idb.js` (+ `memory.js` للاختبارات) |
| الصفحات | `src/js/ui/pages/*.js` — الدليل: `ui/help-topics.js` + مفاتيح `help.*` و `faq.*` |
| الحساب والمزامنة (عميل) | `src/js/services/{account,sync}.js`، `src/js/ui/account.js` |
| الحساب والمزامنة (خادم) | `app/Services/{AuthService,SyncService,PlanLimits}.php`، `app/Repositories/{UserRepository,RecordRepository}.php`، `private/tam-connect` (خاص، git-ignored) |

## خاص بهذا المشروع
- `commit(ops)` معاملة واحدة: التغييرات المرتبطة ذرّية.
- الوقت المنقضي والسلاسل ومجاميع التقارير محسوبة، لا تُخزَّن.
- لغة المستخدم ومظهره محفوظان مع الإعدادات في IndexedDB (لا localStorage).
- أي حقل جديد: يجب أن تمر السجلات القديمة والنسخ الاحتياطية من `clean()`، أو ترقية في `repositories/idb.js` ورفع `version` النسخة.
- المزامنة: كل `commit` لمخزن من `STORES` يُسجَّل في `outbox` في المعاملة نفسها (`tracked()`)، حتى بلا حساب. آخر تعديل يفوز (`at` بالميلي ثانية). أول دخول يضيف البيانات المحلية للحساب دون أن يطغى على ما فيه (`CLAIM_AT`). حساب آخر على الجهاز ← تُزال بياناته المحلية. الخروج يُبقي البيانات.
- الدخول والمزامنة من وحدة Foundation `tam-sync` (ملفات مُدارة: `app/{Controllers,Services,Repositories,Middleware}` للحساب والمزامنة، و`src/js/foundation/{sync,account}.js`). ملك المشروع: `app/Config/sync.php` و`PlanLimits` و`ui/account.js`.
- مخزن جديد في `STORES` يجب إضافته إلى `app/Config/sync.php` في الخادم.
- الحدود حسب الخطة في `PlanLimits` (عدد السجلات المتزامنة). ما يتجاوزها يبقى على الجهاز.
- تحقق يدوي بعد التغيير: افتح التطبيق وجرّب الصفحة المعنية بالعربية والإنجليزية وبالوضعين.
