# GitHub Organization

*Transmission I — Canonical Repository Audit & Migration*

This document defines how the Prismara GitHub repository should be structured, governed, and used for collaborative development.

---

## Repository Setup

### Repository identity

| Setting | Value |
|---|---|
| Name | `prismara` (preferred) or `prismara-quest` |
| Visibility | Private initially; public per `COMMUNITY_LAUNCH_PLAN.md` |
| Default branch | `main` |
| License | Per existing `LICENSE` file at root |
| Topics | `knowledge-platform`, `music`, `philosophy`, `pocketbase`, `react`, `vite` |
| Description | "A canonical knowledge platform built to preserve knowledge, reveal relationships, and cultivate wisdom." |

### Repository initialization

Do **not** let GitHub initialize with a README, `.gitignore`, or license — the local repository already contains all of these. Push from the local baseline.

---

## Branch Strategy

### The core model

```
main ─── always deployable, represents what Hostinger production should reflect
  └── feature/<slug>      short-lived, opened as PR against main
  └── hotfix/<slug>       urgent fixes, opened as PR against main
  └── docs/<slug>         documentation-only changes (optional separate prefix)
```

A permanent `develop` branch is explicitly **deferred** — see `MIGRATION_STRATEGY.md` Phase 3. It adds process overhead without benefit at current team size. Adopt only when multiple contributors are working on concurrent features that need integration testing before reaching `main`.

### Branch naming conventions

| Type | Pattern | Example |
|---|---|---|
| Feature | `feature/<short-slug>` | `feature/knowledge-path-ui` |
| Bug fix | `fix/<short-slug>` | `fix/audio-player-mobile` |
| Documentation | `docs/<short-slug>` | `docs/architecture-consolidation` |
| Hotfix | `hotfix/<short-slug>` | `hotfix/payment-webhook` |
| Schema migration | `migration/<short-slug>` | `migration/add-bookmarks-collection` |

Slashes are allowed by git and GitHub; use them for clarity. Hyphens, not underscores.

### Branch protection on `main`

Required settings via GitHub repository → Settings → Branches → Branch protection rules:

- ✅ Require pull request before merging
- ✅ Require at least 1 approving review
- ✅ Dismiss stale pull request approvals when new commits are pushed
- ✅ Require status checks to pass before merging (add CI check once it exists)
- ✅ Require branches to be up to date before merging
- ✅ Do not allow bypassing the above settings (applies to admins too)
- ❌ Do not allow force pushes to `main`
- ❌ Do not allow deletions of `main`

---

## Collaboration Workflow

### Day-to-day contribution flow

```
1. Create feature branch from main
   git checkout main && git pull origin main
   git checkout -b feature/my-change

2. Make changes, commit often with meaningful messages
   git add <files>
   git commit -m "feat: add knowledge path component"

3. Push branch
   git push origin feature/my-change

4. Open Pull Request on GitHub
   - Reference the task or phase it belongs to
   - Fill in the PR template
   - Self-review the diff before requesting review

5. CI runs automatically (lint + build)

6. Human review + approval

7. Merge to main (squash merge preferred for clean history)

8. Delete the feature branch

9. Sync to Hostinger:
   git pull origin main (inside Hostinger Horizons workspace)
   # reload_app picks up changes automatically
```

### Horizons-first workflow (also valid)

When development happens inside Hostinger Horizons directly (AI-assisted sessions, quick fixes):

```
1. Make and verify changes inside Horizons (reload_app confirms working)

2. Push to GitHub as soon as the change is stable:
   git add <changed files>
   git commit -m "feat: <description>"
   git push origin feature/my-change

3. Open PR, get review, merge

Do not let Horizons-only changes accumulate unpushed.
```

### AI-assisted contribution

AI contributions follow the same flow with one additional rule (per `AI_CONTRIBUTING.md`):
- Every AI output terminates at a human checkpoint before reaching `main`
- AI never merges its own PRs
- AI never pushes directly to `main`
- Commit messages for AI-assisted sessions should note the session context

---

## Release Management

### Version scheme

Prismara uses **semantic versioning** anchored to meaningful platform milestones:

```
v<major>.<minor>.<patch>

Major:  Frozen architecture evolution (requires ADR, rare)
Minor:  Significant feature additions (new knowledge experiences, new pages, major UX changes)
Patch:  Bug fixes, content updates, dependency updates, documentation changes
```

The baseline is `v1.0-foundation` (tagged at first commit). The next release after a meaningful feature addition would be `v1.1.0`.

### Release process

1. Features accumulate on `main` via merged PRs
2. When a release milestone is reached, create a tag:
   ```bash
   git tag -a v1.1.0 -m "v1.1.0: Knowledge Journeys feature"
   git push origin v1.1.0
   ```
3. Create a GitHub Release from the tag with release notes summarizing changes
4. Update `CHANGELOG.md`

### Changelog format

`CHANGELOG.md` follows the [Keep a Changelog](https://keepachangelog.com/) format:

```markdown
## [1.1.0] — 2026-09-01
### Added
- Knowledge Journeys navigation component
### Fixed
- Audio player mobile layout regression
### Changed
- ...

## [1.0.0] — 2026-08-01
### Added
- Initial v1.0-foundation release
```

---

## GitHub Actions (CI/CD)

### Immediate: CI workflow

`.github/workflows/ci.yml` — runs on every PR and push to `main`:

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  lint-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: '.nvmrc'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

### Deferred: deployment automation

Automated deploy from GitHub to Hostinger is intentionally deferred until the manual sync has been exercised reliably multiple times. When the time comes, options include:
- Hostinger's native Git deployment (if available for the plan)
- SSH/rsync via a GitHub Action secret containing deploy credentials
- Hostinger API if available

Do not automate deployment until the manual procedure has a documented track record.

---

## Secrets Management

| Secret | Lives where | Never lives where |
|---|---|---|
| Stripe API keys | `apps/api/.env` (local) + GitHub Actions secrets (CI) | In any committed file |
| PocketBase superuser credentials | Hostinger environment + GitHub Actions secrets | In code or `.env` committed to git |
| Any other API key | Same as above | In code or `.md` files |

The `.gitignore` must exclude all `.env` files. The `.env.example` files document which variables are required. This is the complete contract.

---

## Repository Health Practices

- **Every PR has a description** explaining what changed and why
- **No PR merges without passing CI** (enforced by branch protection)
- **No direct push to `main`** (enforced by branch protection)
- **PocketBase schema changes** always include a migration file in the same PR
- **Route additions** always include SEO metadata (`<Helmet>`) in the same PR
- **Frozen architecture changes** require an ADR in `vault/wiki/adr/` (per `ARCHITECTURE_OVERVIEW.md`)

---

*GitHub is the permanent external record. The running Hostinger instance should always be derivable from a specific commit on `main`. These practices keep that relationship clean.*
