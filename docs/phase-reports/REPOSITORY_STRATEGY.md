# Repository Strategy

## Recommendation: single monorepo, one GitHub repository

Keep the existing monorepo shape (`apps/web`, `apps/api`, `apps/pocketbase`, `vault/`, root docs)
as **one** GitHub repository — do not split into multiple repos per app.

### Why one repo

- The three apps are tightly coupled (shared PocketBase schema, shared env conventions, shared
  deploy cadence) — splitting them would force cross-repo version pinning for no real benefit at
  this scale.
- Prismara's own documentation (`ARCHITECTURE_OVERVIEW.md`) already treats `apps/*` as one system
  with a frozen layer model; a single repo mirrors that mental model exactly.
- One repo = one PR review surface, one CI run, one CHANGELOG — dramatically simpler for a small
  or AI-assisted contributor base.

### Branch model

- `main` — always deployable; represents what Hostinger production should reflect.
- `develop` (optional, adopt only once contributor volume justifies it — per existing
  `CONTRIBUTING.md` guidance already in the repo).
- `feature/<slug>`, `hotfix/<slug>` — short-lived, branched from `main`.

This matches the branch strategy already documented in `CONTRIBUTING.md`; no change needed there.

### What goes in git vs. what doesn't

| In git | Not in git |
|---|---|
| `apps/web/src`, `apps/api/src`, `apps/pocketbase/pb_migrations`, `pb_hooks` (non-platform) | `apps/*/.env*` (secrets) |
| Root + `vault/wiki` documentation | `apps/pocketbase/pb_data/*.db` (runtime data) |
| `package.json` / lockfile | `node_modules/` |
| Config (`vite.config.js`, etc.) — tracked as reference even where platform-managed | build output (`dist/`) |

### Tagging

Use the `v1.0-foundation` tag already recommended in `PHASE_XIX_COMPLETION_REPORT.md` as the
**first commit's tag** in the new GitHub repository — it marks "this is the frozen architecture
Prismara launches source control with," not a new milestone.
