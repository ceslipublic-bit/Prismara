# GitHub Setup

## Repository

- **Name:** `prismara` (or `prismara-quest` to match the product name in `README.md`).
- **Visibility:** private initially (contains architecture/governance detail and historical
  Stripe-key-rotation incident context that should not be public until reviewed); can be made
  public later per `COMMUNITY_LAUNCH_PLAN.md` without a structural change.
- **Default branch:** `main`.

## Initial `.gitignore` (root)

```
node_modules/
dist/
.env
.env.local
apps/api/.env
apps/pocketbase/pb_data/
*.log
.DS_Store
```

`apps/pocketbase/pb_migrations/` and `pb_hooks/` **are** tracked (schema-as-code); only the
runtime `pb_data/` SQLite files are excluded.

## Branch protection (on `main`)

- Require pull request before merge (no direct pushes).
- Require status checks to pass: lint (`npm run lint`) and build (`npm run build`).
- Require at least one human review/approval — consistent with
  `AI_COLLABORATION_PROTOCOL.md`'s rule that AI output always terminates at a human checkpoint.

## Recommended repo scaffolding to add

- `.github/workflows/ci.yml` — runs `npm ci`, `npm run lint`, `npm run build` on every PR and on
  push to `main`.
- `.github/PULL_REQUEST_TEMPLATE.md` — mirrors the existing PR checklist already in
  `CONTRIBUTING.md` (no unrelated files, migrations for schema changes, route/sitemap/rendering-map
  updates kept together).
- `.github/ISSUE_TEMPLATE/` — bug report + feature request, referencing `SUPPORT.md` and
  `CODE_OF_CONDUCT.md` which already exist in-repo.
- `CODEOWNERS` — already exists at root; carries over unchanged.

## Secrets

Store real values only in **GitHub Actions secrets** (for CI) and **Hostinger's own environment
config** (for the running app) — never in the repository, matching the existing `.env.example`
convention already used by `apps/api` and `apps/web`.

## What NOT to change

- No renaming of `apps/web` / `apps/api` / `apps/pocketbase`.
- No new build tool, no monorepo tool (Nx/Turborepo) — plain npm workspaces are sufficient at this
  scale and are what Hostinger Horizons already expects.
