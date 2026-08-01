# PRISMARA — Migration Guide (Horizon → Independent Repository)

**Phase XIII.3B.** This guide takes Prismara from a Horizon-managed project to an independent,
Git-authoritative Canonical Knowledge Platform. The Git repository is the permanent source of
truth for every future deployment, including Hostinger.

No architecture is redesigned. All routes, translations, SEO, the Semantic Knowledge Graph, the
Editorial Layer, the Resonance Engine, PocketBase, and all documentation are preserved.

## 1. Prerequisites

- Node.js **22.x** (see `.nvmrc`), npm **10.x**
- Git
- A PocketBase binary compatible with `apps/pocketbase/pb_migrations/` (bundled at
  `apps/pocketbase/pocketbase`)
- Access to production secrets (Stripe keys, PocketBase encryption key)

## 2. Establish the Git Repository as Source of Truth

```bash
# From the project root
git init                      # if not already a repo
git add -A
git commit -m "Phase XIII.3B: canonical repository foundation"
git remote add origin <your-git-remote>
git push -u origin main
```

Confirm the following are committed and the following are NOT:

- **Committed:** all of `apps/`, `vault/`, `scripts/`, root docs, `pb_migrations/`, `pb_hooks/`.
- **Never committed:** `apps/api/.env`, `apps/web/.env.local`, `.env.local`,
  `pb_data/` runtime data, `dist/`, `node_modules/`, any `*.tar.gz`/`export.zip` archives.

> Security note: prior incidents exposed live Stripe keys inside export archives committed to a
> web-servable path. Never commit `.env` files or export archives. Verify `.gitignore` covers
> `**/.env`, `**/.env.local`, `dist/`, `node_modules/`, `pb_data/`, and `**/exports/`.

## 3. Configuration Management

Copy the example env files and fill real values — never hardcode secrets in source:

```bash
cp .env.local.example .env.local
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

| Variable | File | Purpose |
|---|---|---|
| `POCKETBASE_URL` | `.env.local`, `apps/api/.env` | PocketBase base URL |
| `WEB_APP_URL` | `.env.local` | Frontend URL (CORS/links) |
| `API_SERVER_URL` | `.env.local`, `apps/web/.env.local` | Express API URL |
| `STRIPE_SECRET_KEY` | `apps/api/.env` | Stripe server-side key (rotate if ever exposed) |
| `STRIPE_WEBHOOK_SECRET` | `apps/api/.env` | Stripe webhook signature secret |
| `PB_ENCRYPTION_KEY` | environment | PocketBase settings encryption |

## 4. Horizon Compatibility (optional, preserved)

Horizon-specific tooling (`plugins/visual-editor/`, `plugins/selection-mode/`,
`plugins/session-journal/`, `plugins/site-pages/`, PocketBase superuser bootstrap hooks) is
platform-owned and optional. It is retained so the project still works inside Horizons, but it
is **not required** for an independent build or deployment. No action is needed to migrate away
from it — the production build ignores it. Leave these files untouched.

## 5. Install & Verify Locally

```bash
npm install          # root + all workspaces
npm run dev          # web:3000, api:3001, pocketbase:8090 concurrently
```

PocketBase applies any unapplied migrations on start. Verify:

- Home and all editorial routes load and switch languages (en/es/fr/de/ja).
- Music Library shows all tracks; audio player persists across navigation.
- `/knowledge-graph` and `/admin/resonance` load.

## 6. Production Build

```bash
npm run build
```

Runs `vite build` (output `dist/apps/web`) then `postbuild`:
`scripts/prerender.mjs` (static SEO snapshots for editorial routes × 5 locales) and
`scripts/generate-graph.mjs` (deterministic Semantic Knowledge Graph artifacts).

## 7. Deploy to Hostinger (or any host)

1. Build on CI or locally from the committed repository state.
2. Upload `dist/apps/web` to the web root; the included `.htaccess` provides SPA fallback to
   `index.html`.
3. Run the Express API (`apps/api`) as a Node service with its `.env` populated.
4. Run PocketBase (`apps/pocketbase`) as a service with `PB_ENCRYPTION_KEY` set and
   `pb_migrations/` present; migrations apply on start.
5. Point `POCKETBASE_URL` / `API_SERVER_URL` at the deployed services.

Because the repository is authoritative, every deployment is reproducible from a clean clone +
`npm install` + `npm run build` — no Horizon environment required.

## 8. Post-Migration Verification Checklist

- [ ] Clean clone builds with no errors.
- [ ] All routes reachable; SPA fallback works.
- [ ] All 5 language variants render, hreflang present.
- [ ] Pre-rendered HTML contains SEO metadata + JSON-LD before JS runs.
- [ ] Semantic Knowledge Graph artifacts generated deterministically.
- [ ] PocketBase collections and rules match schema; migrations applied.
- [ ] No `.env` or export archive committed or web-servable.
- [ ] Stripe key valid and rotated if ever exposed.
