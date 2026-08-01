# Deployment Integration

*Transmission I — Canonical Repository Audit & Migration*

This document defines how the GitHub repository connects to the Hostinger production environment, the deployment workflow, environment management, and rollback procedures.

---

## Architecture

```
                        GitHub (source of truth)
                               │
                          git pull
                               │
                               ▼
             Hostinger Horizons Sandbox (running instance)
             /home/u845694530/websites/W0zIkWdGF/public_html/
                               │
                        reload_app
                               │
                    ┌──────────┼──────────┐
                    ▼          ▼          ▼
                 apps/web   apps/api  apps/pocketbase
                (port 3000) (port 3001) (port 8090)
                               │
                         pb_migrations/
                         (applied on restart)
```

GitHub holds the **canonical source**. Hostinger holds the **running instance**. The relationship between them is a deliberate `git pull` — manual at first, automated later.

---

## Environments

### Production (Hostinger)

The Hostinger Horizons sandbox at the current path is the single production environment. It serves the live site through Hostinger's hosting infrastructure.

- **URL:** Custom domain + Hostinger preview URL
- **Configuration:** Environment variables in Hostinger's environment settings + `apps/api/.env`
- **Database:** `apps/pocketbase/pb_data/` — runtime-local, never committed to git
- **Schema:** Applied automatically from `pb_migrations/` on `reload_app`/restart

### Staging

The existing Hostinger Horizons preview URL (`*.app-preview.com`) already functions as a staging surface. No separate environment needs to be provisioned for Transmission I. A dedicated staging subdomain is a deferred improvement.

### Local development (optional, future)

Developers who wish to work locally can clone the GitHub repository and run:

```bash
npm ci
# Copy apps/api/.env.example to apps/api/.env and fill in values
# Copy apps/web/.env.example to apps/web/.env.local and fill in values
npm run dev
```

PocketBase must be started separately for local development. The sandbox manager handles this in Horizons; local developers run `./pocketbase serve` directly.

---

## Deployment Workflow

### Standard deployment (manual sync)

After a PR is merged to `main` on GitHub:

```bash
# Inside Hostinger Horizons workspace terminal
git pull origin main

# The sandbox manager detects changes and restarts services
# PocketBase applies any new pb_migrations/ automatically on restart
# reload_app confirms everything is healthy
```

**No manual build step is required** — Hostinger Horizons handles the dev server and build process. The `npm run build` in CI validates the build, but the production instance uses the Horizons-managed pipeline.

### Emergency hotfix deployment

```bash
# Create hotfix branch from main
git checkout main && git pull
git checkout -b hotfix/critical-fix

# Make the minimal change
# Commit and push
git push origin hotfix/critical-fix

# Open PR — expedited review
# Merge to main
# git pull on Hostinger
```

Hotfixes bypass the normal feature cycle but not the PR requirement. No direct push to `main`.

---

## Environment Variables

### Required variables (document in .env.example, never commit real values)

**apps/api/.env:**
```
# Payment
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PUBLISHABLE_KEY=

# PocketBase
POCKETBASE_URL=http://127.0.0.1:8090
POCKETBASE_ADMIN_EMAIL=
POCKETBASE_ADMIN_PASSWORD=

# Server
PORT=3001
NODE_ENV=production
```

**apps/web environment (via Vite, in .env.local for local dev only):**
```
VITE_POCKETBASE_URL=http://127.0.0.1:8090
VITE_API_URL=/hcgi/api
```

In the Hostinger Horizons environment, these values are configured through the platform's environment settings, not committed files.

### Secret rotation procedure

When a secret (e.g., Stripe key) is rotated:
1. Update the value in Hostinger's environment settings
2. Update the value in GitHub Actions secrets (for CI)
3. Do **not** commit the new value anywhere
4. Trigger `reload_app` to pick up the new value
5. Verify payment flows work with the new key

---

## PocketBase Migration Management

PocketBase schema is managed exclusively through `apps/pocketbase/pb_migrations/*.js`.

### Migration rules

- **Never POST to `/api/collections` at runtime** to change schema
- Every schema change gets a migration file with a timestamp prefix
- Migration files are committed to git in the same PR as the code that uses the new schema
- Migrations are **forward-only** — write `down` functions only when genuinely needed and tested
- `reload_app` applies unapplied migrations automatically

### Migration deployment flow

```
1. Developer writes new migration file locally
2. Migration is committed to feature branch
3. PR merged to main
4. git pull on Hostinger
5. reload_app triggers restart
6. PocketBase applies the new migration
7. Schema change is live
```

The ordering guarantee: since migrations are applied on restart in filename order, and filename order = commit order in git, the schema state in production is always derivable from `main`.

---

## Rollback Procedures

### Code rollback

Since `main` is always deployable and tagged releases exist:

```bash
# Identify the last known-good tag or commit
git log --oneline

# Roll back to a specific commit (creates a new rollback commit — preferred)
git revert HEAD...<bad-commit-sha>
git push origin main

# OR roll back to a specific tag (more drastic — use with caution)
git checkout v1.0-foundation
git push origin main --force-with-lease  # only with team consensus
```

**Preferred rollback method:** `git revert` creates a forward rollback commit, preserving history. Force-pushing to `main` should only happen with explicit team consensus and only in a crisis.

### Database rollback

PocketBase migrations are **not automatically rolled back** during a code rollback. If a migration added a column that needs to be removed:

1. Write a new **forward** migration that undoes the change (e.g., removes the added column)
2. Apply it via the normal deployment flow

Never delete or modify an already-applied migration file. The migration history is the schema audit trail.

### Rollback decision criteria

| Situation | Rollback approach |
|---|---|
| New code breaks the UI | `git revert` + merge + `git pull` on Hostinger |
| New migration causes DB error | Write a compensating migration + apply forward |
| Secret compromised | Rotate the secret (no rollback needed) |
| Configuration error | Fix the config + `reload_app` |
| Complete sandbox failure | Restore from last Horizons backup + `git pull` latest `main` |

---

## Deployment Verification Checklist

After every deployment to production:

- [ ] `reload_app` reports success (no startup errors)
- [ ] Homepage loads in browser
- [ ] Music player is functional
- [ ] PocketBase health endpoint responds (`/api/health`)
- [ ] Express API responds (`/hcgi/api/health` or equivalent)
- [ ] Any newly added routes are accessible
- [ ] No console errors in browser developer tools
- [ ] If schema changed: confirm new collections/fields are accessible

---

## Monitoring

No automated monitoring infrastructure is introduced in Transmission I. Current observability:

- **PocketBase error log:** `inspect_pocketbase` tool shows recent errors
- **Browser session journal:** `session-journal.js` captures runtime events
- **Express logs:** available in the API server output
- **Hostinger dashboard:** uptime and traffic visible in the hosting control panel

Automated alerting (uptime monitoring, error rate alerts) is a deferred improvement for when traffic volume warrants the overhead.

---

*The deployment integration is deliberately simple: git pull, reload, verify. Complexity is added only when simplicity has been proven to be the bottleneck.*
