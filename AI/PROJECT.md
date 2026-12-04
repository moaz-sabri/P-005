# Notes — Project Profile (Foundation ID: P-005)

## What this is
A local-first static PWA: sessions, tasks, notes and habits. Vanilla JS
(ESM, no framework), IndexedDB storage, Sass → Bootstrap-based CSS, esbuild
bundling. Arabic (RTL) and English. No account, no server, no backend of
any kind — Docker here only serves the already-built static files via nginx.

This repo already carries its own AI-instructions file at the root,
**`AGENTS.md`** — read that first; it is the authoritative short-form rules
for this project and this `AI/` folder only adds the Foundation-specific
detail AGENTS.md doesn't need to repeat.

Foundation's standard docs (`core/standards/*.md`) are written for a
PHP/MySQL stack. None of the PHP-specific items apply here — there is no
backend. Where the docs describe principles (naming, layered separation,
hardened Docker, defense-in-depth headers, "never declare success without
running it"), this project already meets them.

## Stack
- Frontend only: vanilla JS, `ui → services → data`, `domain` pure/no I/O
  (see `AGENTS.md` and `docs/ARCHITECTURE.md`)
- Storage: IndexedDB (`src/js/data/idb.js`), versioned schema with upgrade
  steps, JSON/CSV export/backup
- i18n: Arabic/English, `[Arabic, English]` tuples in `src/js/i18n/strings.js`
- Build: esbuild + rtlcss + sass, output to `dist/`
- Serving: nginx (Docker or any static host) — no Node/PHP needed at runtime
- Tests: eslint + `node --test`, CI builds *and* runs the Docker image to
  confirm it actually serves

## Foundation alignment status
| Area | Status |
|---|---|
| Docker service naming (`{service}-{project_id}`) | ✅ fixed by this pass — `web`/`dev` → `web-005`/`dev-005`, `container_name` added to match |
| Port range | ✅ already compliant — `8036` is within Foundation's 80xx web range |
| Security headers | ✅ brought to parity with P-003/P-004 by this pass — added `X-Frame-Options`, `X-XSS-Protection`, and an HTTP-header CSP identical to the `<meta>` CSP already in `src/index.html` (that one was already live and proven safe; the header adds `frame-ancestors`, which `<meta>` can't set) |
| Layered architecture | ✅ already documented and enforced: `ui → services → data`, `domain` pure — equivalent in spirit to Foundation's Controller→Service→Repository |
| i18n | ✅ already implemented (ar/en) |
| Testing discipline | ✅ already strong — CI runs lint + unit tests *and* builds the Docker image and curls it, which is stricter than most Foundation projects do |
| `AI/` documentation | ✅ added by this pass, alongside the pre-existing `AGENTS.md` (kept, not replaced) |
| PHP-specific items (Composer, Eloquent, SQL migrations, Slim DI) | ⛔ not applicable — no backend exists in this architecture |

## Where things live
`docs/ARCHITECTURE.md` for the layer map, `docs/DEVELOPMENT.md` for the
day-to-day workflow and common-change recipes, `docs/DEPLOY.md` for hosting
options (one-click scripts, Docker, static hosting).
