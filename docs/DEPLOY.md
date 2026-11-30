# التشغيل والنشر — Run and deploy

التطبيق ملفات ثابتة: لا قاعدة بيانات ولا خادم تطبيقات.

## محلياً بضغطة
Windows: شغّل `start.bat` — Linux/macOS: `./start.sh` (يتطلب Node.js 20+).
ثم http://127.0.0.1:8036. فتح `index.html` مباشرة من القرص لا يعمل.

## Docker
```bash
docker compose up -d --build        # http://127.0.0.1:8036
PORT=9000 docker compose up -d      # منفذ آخر
HOST=0.0.0.0 docker compose up -d   # متاح للشبكة
docker compose down
```

## خادم بسيط أو استضافة ثابتة
```bash
npm ci && npm test && npm run build
```
ارفع محتويات `dist/` (nginx أو Apache أو استضافة مشتركة أو GitHub Pages)، ويعمل داخل مجلد فرعي. لا يحتاج الخادم إلى Node أو PHP.

- استخدم **HTTPS**: دونه (خارج localhost) لا يعمل التثبيت ولا العمل دون إنترنت.
- لا تُخزّن `sw.js` طويلاً (`Cache-Control: no-cache`).
- ابنِ دائماً قبل الرفع. بعد النشر قد تحتاج إلى تحميل الصفحة مرتين.
- البيانات مرتبطة بالعنوان: تغيير النطاق أو المنفذ يبدأ بقاعدة فارغة. انقلها بنسخة احتياطية.
