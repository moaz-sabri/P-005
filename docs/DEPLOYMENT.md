<!-- Managed by Foundation — identical in every full-stack project. -->
# النشر — Notes

## Docker (التطوير)
```bash
cp .env.example .env
docker compose up -d                   # http://127.0.0.1:8005
docker compose --profile tools up -d   # + phpMyAdmin http://127.0.0.1:9005
docker compose logs -f app-005
docker compose exec app-005 composer test
docker compose down        # docker compose down -v يحذف القاعدة
```
الخدمات: `app-005` (PHP-FPM، يشغّل `composer install` ويبني قاعدة فارغة من `database/schema.sql` عند البدء)، `web-005` (nginx)، `mysql-005`، `node-005` (يبني الأصول مرة ثم يتوقف؛ للمراقبة: `docker compose run --rm node-005 node scripts/serve.mjs --no-server`)، و`phpmyadmin-005` عند الطلب فقط (`--profile tools`).

## استضافة PHP (الإنتاج)
```bash
composer install --no-dev -o     # أو داخل حاوية app-005
npm ci && npm run package        # ← release/notes-<الوقت>.zip
```
ارفع الزيب وفكّه، ثم اتبع `DEPLOY.txt` الموجود داخله (فيه أيضاً `deploy/nginx.conf`).

**HTTPS** إلزامي للكوكيز الآمنة والتثبيت والعمل دون إنترنت.
