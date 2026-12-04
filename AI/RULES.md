# Rules for AI-assisted work on Notes (P-005)

The short, authoritative rules are in root `AGENTS.md` — read it first. This
file adds only what's specific to Foundation compliance and doesn't belong
in that short file.

1. **No backend is being introduced.** This is deliberately static and
   local-first. Docker here only serves pre-built files via nginx — do not
   propose an API server, database, or accounts.

2. **Respect `ui → services → data`, with `domain` pure (no I/O).** Every
   write goes through `domain/schema.js`'s `clean()` validator (per
   `AGENTS.md`).

3. **IndexedDB schema changes need a version bump and an upgrade step** in
   `src/js/data/idb.js`, and `clean()` must still accept old records/backups
   — see `docs/DEVELOPMENT.md` §"Add a field to a record".

4. **Never insert user text as HTML** — use the `h()` helper, per
   `AGENTS.md`. No runtime dependencies, no external network requests from
   the app itself (this is a documented, deliberate privacy property — data
   never leaves the browser).

5. **The CSP (both the `<meta>` tag in `src/index.html` and the matching
   HTTP header added in `docker/nginx.conf`) must stay in sync.** If you
   change one, change the other the same way. Both are currently:
   `default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'
   data:; object-src 'none'; base-uri 'none'; form-action 'none'` (the
   header additionally sets `frame-ancestors 'none'`, which `<meta>`
   cannot express).

6. **Docker service naming follows Foundation's `{service}-{project_id}`
   convention**: `web-005` (the built app served by nginx), `dev-005`
   (the `--profile dev` live-source dev container). Port `8036` is already
   within Foundation's 80xx web range — don't reassign without checking
   other Foundation projects for collisions.

7. **Text only in `src/js/i18n/strings.js`**, as `[Arabic, English]` tuples
   — never a hardcoded string elsewhere (per `AGENTS.md`).

8. **"Never declare success without running it."** `npm test && npm run
   build` must pass, then manually click through the app in a browser
   (Arabic and English, light and dark, 360px wide, no console errors) per
   `docs/DEVELOPMENT.md`'s pre-PR checklist. CI additionally builds the
   Docker image and curls it — don't remove that step, it's what actually
   proves the container serves.

9. **No PHP/Composer/database-migration artifacts belong in this repo.** If
   a future task asks to "apply Foundation structure" literally here
   (`app/Controllers`, `database/migrations`), stop and clarify with the
   user first — there is no backend for those to attach to.
