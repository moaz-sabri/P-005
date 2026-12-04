# Workflow — Notes (P-005)

## Quick start
```bash
npm ci
npm run dev     # build once, serve http://127.0.0.1:8036
```
Or: `start.bat` (Windows) / `./start.sh` (Linux/macOS) — one-click
install+build+serve. Or Docker: `docker compose up -d --build`.

## Tests (before every PR)
```bash
npm test        # eslint + logic/translation tests
npm run build   # dist/
```
Then manually in a browser: every button/form touched, Arabic and English,
light and dark, 360px wide, no console errors (per `docs/DEVELOPMENT.md`).

## Docker services (renamed this pass)
| Role | Service key | Container name | Notes |
|---|---|---|---|
| Built app via nginx | `web-005` | `web-005` | port `${PORT:-8036}`, bound to `${HOST:-127.0.0.1}` |
| Live-source dev container | `dev-005` | `dev-005` | `--profile dev` only |

```bash
docker compose up -d --build        # production-style: built app via nginx
docker compose --profile dev up dev-005   # build from your sources with Node
PORT=9000 docker compose up -d      # different port
HOST=0.0.0.0 docker compose up -d   # expose beyond this machine (put HTTPS in front)
docker compose down
```

## Static hosting (no Docker, no Node on the server)
```bash
npm ci && npm test && npm run build
```
Upload the contents of `dist/` to any static host (nginx, Apache, shared
hosting, GitHub Pages) — it works inside a subfolder too. Requires HTTPS
outside localhost for install/offline to work.

## What this pass changed (2026-12-04)
- **Docker service renaming** to Foundation's `{service}-{project_id}`
  convention: `web` → `web-005`, `dev` → `dev-005` in `docker-compose.yml`
  (added explicit `container_name` to match), and updated
  `.github/workflows/ci.yml`'s `docker compose build/up` commands to match.
- **Security headers**: added `X-Frame-Options: DENY`,
  `X-XSS-Protection: 1; mode=block`, and an HTTP-header
  `Content-Security-Policy` to `docker/nginx.conf`, mirroring the `<meta>`
  CSP already live in `src/index.html` (that one was already proven safe
  in production — the header version additionally sets
  `frame-ancestors 'none'`, which a `<meta>` tag cannot).
- Added this `AI/` folder alongside the pre-existing root `AGENTS.md`
  (kept as-is — it's the short authoritative rules file; this folder adds
  Foundation-specific detail only).

## Verify on your own machine
```bash
cd C:\Users\GySab\Desktop\P-005
docker compose down -v
docker compose up -d --build
docker compose ps                         # web-005 running
curl -I http://127.0.0.1:8036/            # check CSP/X-Frame-Options headers present
curl http://127.0.0.1:8036/manifest.webmanifest
npm test && npm run build
```
Then open http://127.0.0.1:8036 in a browser and click through once (devtools
console should show no CSP violations — the header matches the already-live
meta tag, so this should be a no-op, but worth a look).
