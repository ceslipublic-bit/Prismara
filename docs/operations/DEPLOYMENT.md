# Deployment Architecture — Hostinger Business Hosting

**Status:** Architecture proposal / documentation. No deployment or hosting change has been made to produce this document; the application continues to run exactly as configured today.

## 1. Constraints to design around

- Hostinger Business Hosting is primarily an Apache-fronted shared/managed hosting environment. It does not guarantee an always-on Node.js process (sidecars can hibernate when idle) — this rules out a traditional always-on Node SSR server.
- The current app is a Vite-built React SPA (`apps/web`) plus two Node services (`apps/api` Express, `apps/pocketbase` PocketBase) that are treated as sidecars in the current sandbox.
- Nothing in this document requires changing the application's code, framework, or data model.

## 2. Recommended architecture

### 2.1 Static deployment (frontend)

- Build artifact: `dist/apps/web` (produced by `npm run build`, including the `postbuild` pre-render step).
- Deploy this directory as static files served directly by Apache under Hostinger Business Hosting's `public_html`.
- `apps/web/public/.htaccess` already provides SPA fallback rewrite rules (excluding real files/dirs and `.tar.gz`/static assets) — this is compatible with Apache on Hostinger without modification.
- Pre-rendered route snapshots (`dist/philosophy/index.html`, etc.) are served as real files ahead of the SPA fallback, so crawlers get static HTML while real users get the hydrated SPA — no server logic required for this behavior.

### 2.2 Node deployment (API + PocketBase)

- `apps/api` (Express) and `apps/pocketbase` (PocketBase binary) both need a persistent Node/binary process. On Hostinger Business Hosting (shared, Apache-based) there is no native long-running Node process manager — options, in order of preference:
  1. **Hostinger VPS / Node.js hosting tier** (if available on the account) running both processes under a process manager (`pm2` or systemd units), each bound to a local port (e.g. `127.0.0.1:3001` for Express, `127.0.0.1:8090` for PocketBase).
  2. **Separate small VPS/container** dedicated to `apps/api` + `apps/pocketbase`, with the static frontend still served from Hostinger Business Hosting.
- Whichever option is used, the frontend's calls to `/hcgi/api/*` and PocketBase's `/hcgi/platform/*` prefix (see `apps/web/src/lib/apiServerClient.js` and `pocketbaseClient.js`) must be mapped to the real backend origin via a **reverse proxy** (see below) — the frontend code paths do not need to change.

### 2.3 Reverse proxy

- Use Apache's `mod_proxy` / `mod_proxy_http` (available on most Hostinger Business plans, or via `.htaccess` `RewriteRule ... [P]` directives) to forward:
  - `/hcgi/api/*` → `http://127.0.0.1:3001/*` (Express)
  - `/hcgi/platform/*` → `http://127.0.0.1:8090/*` (PocketBase)
- This preserves the existing browser-side path prefixes used throughout the frontend (`API_SERVER_URL = '/hcgi/api'`, PocketBase client base `'/hcgi/platform'`) with zero frontend code changes.
- If Business Hosting cannot proxy to arbitrary local ports (shared-hosting restriction), fall back to hosting `apps/api` and `apps/pocketbase` on a subdomain (e.g. `api.prismara.quest`, `pb.prismara.quest`) fronted by their own SSL certs, and update only the two client base URLs (`apiServerClient.js`, `pocketbaseClient.js` are currently read-only infra files provisioned by the platform — in an independent deployment these become ordinary config and the base URL becomes an environment variable).

### 2.4 PocketBase deployment specifics

- Ship the `apps/pocketbase/pocketbase` binary (or the correct binary for the target OS/arch) alongside `pb_migrations/` and `pb_hooks/`.
- Run migrations on deploy: `./pocketbase migrate up` (or the packaged `migrations:up` npm script) before starting the server, so schema changes ship atomically with each release.
- Persist `pb_data/` on a durable volume — never ephemeral storage — since it holds the live SQLite database and uploaded files (audio, artwork, avatars).
- Run PocketBase behind the same reverse proxy as Express, on its own internal port, never exposed directly to the public internet without TLS termination in front of it.

### 2.5 SSL / TLS

- Hostinger Business Hosting includes free SSL (Let's Encrypt) for the primary domain — enable and force HTTPS redirection at the Apache/`.htaccess` level (`RewriteCond %{HTTPS} off` → redirect to `https://`).
- If `apps/api`/`apps/pocketbase` are hosted on a separate VPS/subdomain, issue and auto-renew certificates there independently (Let's Encrypt via `certbot`), and ensure the reverse-proxy hop between Apache and those services happens over `http` only on a private/loopback network — never plaintext over the public internet.

### 2.6 Caching, compression, HTTP/2

- Enable Apache `mod_deflate`/`mod_brotli` for text-based assets (HTML, CSS, JS, JSON, SVG) — standard on Hostinger Business Hosting, typically a one-line `.htaccess` addition alongside the existing SPA rules.
- Set long-lived `Cache-Control` headers for hashed Vite build assets (`/assets/*.js`, `*.css` with content hashes in filenames) since they are immutable per build; use short/no-cache for `index.html` and the pre-rendered route snapshots so releases propagate immediately.
- HTTP/2 is typically enabled account-wide on Hostinger's Apache stack when SSL is active — no application change needed; verify via response headers after SSL is enabled.

### 2.7 Security headers

Add via `.htaccess` (or equivalent Apache vhost config) without touching application code:
- `Strict-Transport-Security: max-age=63072000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Content-Security-Policy` — scoped carefully to allow the fonts (`fonts.googleapis.com`, `fonts.gstatic.com`), PocketBase/API origins, and any payment provider iframes (Stripe/PayPal) already in use.

### 2.8 Backup strategy

- **PocketBase data (`pb_data/`):** scheduled filesystem snapshot/backup (daily) of the SQLite DB and file storage; retain a rolling window (e.g. 7 daily + 4 weekly). PocketBase also supports its own backup export via the admin API/CLI — prefer that over raw file copy when possible for consistency.
- **Static build artifact:** each deployed `dist/apps/web` is reproducible from source + `npm run build`, so it does not need independent backup beyond source control.
- **Source code:** the Git repository (see below) is the backup of truth for application code and migrations.
- **Secrets:** never included in backups of source; store `.env` values in a secrets manager or the hosting panel's environment-variable UI, backed up separately and access-controlled.

### 2.9 Cron jobs

- Hostinger Business Hosting supports cron jobs at the account level. Current candidates, none implemented yet:
  - PocketBase data backup snapshot (daily).
  - Expired `download_events`/`purchases` token cleanup (per `expires_at` on the `purchases` collection).
  - Scheduled rebuild trigger for the pre-render pipeline if/when editorial content is updated on a schedule rather than per-deploy (see `ROADMAP.md`).
- No cron jobs exist today; this section documents future candidates only.

## 3. Deployment pipeline (proposed, not implemented)

```
git push origin main
        │
        ▼
CI (build stage): npm ci → npm run build (vite build + postbuild prerender)
        │
        ▼
Artifact: dist/apps/web  ──────────────►  Upload to Hostinger public_html (static)
        │
        ▼
apps/api + apps/pocketbase: deploy to Node-capable host/VPS
        │  (pm2/systemd process manager, migrations:up run before start)
        ▼
Reverse proxy (Apache mod_proxy) wires /hcgi/api and /hcgi/platform to the services
        │
        ▼
SSL certs verified, security headers + caching rules active, smoke test routes
```

## 4. What this document does NOT change

- No code, route, component, or PocketBase schema has been modified.
- No hosting migration has actually occurred — this is the architecture to execute against in a future, explicitly-scoped migration phase.
