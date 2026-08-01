# Risk Mitigation

*Transmission I — Canonical Repository Audit & Migration*

This document identifies all significant risks in the migration from a Hostinger-only sandbox to a GitHub-canonical repository, with mitigation strategies, a verification checklist, and rollback procedures for the migration itself.

---

## Risk Register

### CRITICAL RISKS

---

**RISK-001: Secrets committed to GitHub**

| | |
|---|---|
| **Likelihood** | Medium — without a `.gitignore`, a single `git add .` would include `apps/api/.env` |
| **Impact** | Critical — production credentials (Stripe keys, PocketBase admin) would be public or semi-public, requiring immediate rotation |
| **Category** | Security |

**Mitigation:**
1. Create `.gitignore` as the absolute first step — before `git init` if possible, or before any `git add`
2. Run `git status` and read every line before the first commit
3. Run `git diff --cached --name-only` to see exactly what will be committed
4. Add `apps/api/.env` and `apps/api/.env.production` explicitly to `.gitignore` even if they are also covered by a glob pattern
5. After pushing to GitHub, verify the repository does not contain any `.env` files: browse the GitHub file tree or search for `STRIPE_SECRET`

**If triggered:** immediately rotate all secrets found in the repository. Remove from git history using `git filter-branch` or `git-filter-repo`. Assume the secrets are compromised regardless of repository visibility.

---

**RISK-002: pb_data/ committed to GitHub**

| | |
|---|---|
| **Likelihood** | Medium — without `.gitignore`, database files would be staged |
| **Impact** | High — user data (emails, purchase records, auth tokens) in version control; PII exposure |
| **Category** | Privacy / Security |

**Mitigation:**
1. `.gitignore` must include `apps/pocketbase/pb_data/` explicitly
2. Verify before first commit that no `.db` files appear in `git status`

**If triggered:** rotate all authentication tokens, notify affected users if PII was exposed, remove from git history.

---

**RISK-003: No external backup before migration**

| | |
|---|---|
| **Likelihood** | Low (Horizons has internal backups) |
| **Impact** | Critical — if the sandbox is reset during the migration, all history is lost |
| **Category** | Durability |

**Mitigation:**
1. Before any `git init` or file movement, trigger a manual Horizons backup if the interface allows it
2. Do the migration in a short, focused session — minimize the window between "Horizons only" and "GitHub exists"
3. Once the first push to GitHub succeeds, this risk is substantially mitigated

---

### HIGH RISKS

---

**RISK-004: Documentation cross-reference links broken during reorganization**

| | |
|---|---|
| **Likelihood** | Medium — 137 markdown files contain internal links to each other |
| **Impact** | High — broken links undermine the knowledge navigation that is central to Prismara's identity |
| **Category** | Documentation integrity |

**Mitigation:**
1. Move files using `git mv` — git tracks renames and the history is preserved
2. After moving a batch of files, do a spot-check on cross-references in the most-referenced documents (`FOUNDATION.md`, `README.md`, `CONTRIBUTING.md`)
3. Phase 2 (document reorganization) is committed in small, reviewable batches — not one massive commit
4. Add a CI lint step later that checks for broken internal links (a "Soon" improvement)

---

**RISK-005: Horizons-GitHub drift — edits not pushed back**

| | |
|---|---|
| **Likelihood** | Medium — when development happens inside Horizons, it is easy to forget to push |
| **Impact** | High — GitHub `main` diverges from the live site; the audit trail breaks; future contributors get a stale snapshot |
| **Category** | Workflow compliance |

**Mitigation:**
1. Establish the rule immediately and explicitly: "no change is real until it is on GitHub `main`"
2. At the end of every Horizons session, run `git status` to see what has not been committed
3. In the early weeks: do a weekly diff between the Hostinger workspace and GitHub `main` to catch drift

---

**RISK-006: Migration fails mid-way, leaving documentation in an inconsistent state**

| | |
|---|---|
| **Likelihood** | Low |
| **Impact** | Medium — partial reorganization is more confusing than no reorganization |
| **Category** | Migration execution |

**Mitigation:**
1. Complete Phase 1 (version control baseline) fully before beginning Phase 2 (documentation reorganization)
2. In Phase 2, each batch of moves is committed separately with a clear commit message
3. If Phase 2 must be interrupted, leave the repository in a consistent state: either all of one category moved, or none of it
4. Never commit "half-moved" directories where some files have moved and others have not

---

### MEDIUM RISKS

---

**RISK-007: CI build environment differs from Hostinger production**

| | |
|---|---|
| **Likelihood** | Medium — GitHub Actions uses Ubuntu; Hostinger uses a managed Linux environment; Node version may differ |
| **Impact** | Medium — CI passes but production fails, or vice versa |
| **Category** | Environment parity |

**Mitigation:**
1. Use `.nvmrc` (already present) to pin the Node version in CI (`node-version-file: '.nvmrc'`)
2. Verify the `.nvmrc` version matches what Hostinger actually runs
3. If a CI-to-production discrepancy is found, update `.nvmrc` to match production

---

**RISK-008: PocketBase migrations applied out of order across environments**

| | |
|---|---|
| **Likelihood** | Low |
| **Impact** | High — schema inconsistency between local/Horizons and GitHub state |
| **Category** | Schema management |

**Mitigation:**
1. The existing discipline is correct and sufficient: migrations only via files, never via live API
2. Migration file names use timestamp prefixes; timestamp order = application order
3. When reviewing PRs that contain migrations, ensure the timestamp is later than all existing migrations in `main`
4. Never modify an already-applied migration file (per existing rules)

---

**RISK-009: Platform-owned files (plugins/, eslintrc, etc.) accidentally modified and pushed**

| | |
|---|---|
| **Likelihood** | Low |
| **Impact** | Low-Medium — may break platform integration or cause confusion |
| **Category** | Platform compatibility |

**Mitigation:**
1. Document the platform-owned file list in `CONTRIBUTING.md` and the PR template
2. PR review should flag any changes to `plugins/`, `.eslintrc*`, `vite.config.js`, `pocketbase` binary, `pb_hooks/superusers*.pb.js`, `pb_migrations/1764579159_create_superuser.js`, `pb_migrations/1769159103*`, `pb_migrations/1769164585*`, `pb_migrations/1774828800*`, `pb_migrations/1774828801*`, `pb_migrations/1774828802*`

---

**RISK-010: Repository made public prematurely**

| | |
|---|---|
| **Likelihood** | Low |
| **Impact** | Medium — internal governance docs, incident history, and architectural decisions become public without review |
| **Category** | Communications |

**Mitigation:**
1. Repository starts private
2. Public visibility requires an explicit human decision with content review
3. Document this as an intentional step in `GITHUB_ORGANIZATION.md` and `MIGRATION_STRATEGY.md`

---

## Verification Checklist

### Before first push to GitHub (CRITICAL)

- [ ] `.gitignore` is in place and committed
- [ ] `git status` shows no `.env` files
- [ ] `git status` shows no `pb_data/` directory
- [ ] `git status` shows no `node_modules/` directories
- [ ] `git status` shows no `dist/` directories
- [ ] Search the staged files for `STRIPE_SECRET`, `sk_live`, `sk_test` — nothing should match
- [ ] `apps/api/.env.example` exists (documents variable names, no real values)
- [ ] Repository is set to **private** before first push

### After first push to GitHub

- [ ] Browse the GitHub file tree: no `.env` files visible
- [ ] Browse the GitHub file tree: no `pb_data/` directory visible
- [ ] `v1.0-foundation` tag exists on GitHub
- [ ] `main` branch has protection rules enabled
- [ ] CI workflow file exists and a test run has triggered

### After each Phase 2 document move

- [ ] `git mv` was used (preserves history), not `rm` + new file
- [ ] Key cross-references spot-checked (`FOUNDATION.md`, `README.md`, `CONTRIBUTING.md`)
- [ ] Commit message clearly describes which files were moved and to where

### After every deployment to Hostinger

- [ ] `reload_app` reports success
- [ ] Homepage loads correctly
- [ ] PocketBase health check passes
- [ ] No JavaScript errors in browser console
- [ ] If new migrations were included: confirm they were applied (check PocketBase admin or `inspect_pocketbase`)

---

## Rollback Plan — Migration Specific

### If Phase 1 goes wrong before push

The sandbox state is unchanged. Delete the local git repository (`rm -rf .git`) and start over. Nothing on the live site is affected.

### If Phase 1 goes wrong after push (secrets committed)

1. Revoke/rotate all secrets immediately (assume they are compromised)
2. Remove secrets from git history: `git filter-repo --invert-paths --path apps/api/.env`
3. Force-push the cleaned history to GitHub
4. Delete and recreate the GitHub repository if force-push is not sufficient
5. Document the incident in `SECURITY_INCIDENT_VERIFICATION.md`

### If Phase 2 document reorganization creates confusion

Phase 2 is committed in small, well-described batches. If a batch creates broken links or confusion:
1. Open a hotfix PR that corrects the broken references
2. Or revert the problematic batch: `git revert <batch-commit-sha>`
3. Re-do the move more carefully

### If the live site breaks after a `git pull`

1. Identify the commit that broke it: `git log --oneline`
2. `git revert <breaking-commit>` and push to `main`
3. `git pull` on Hostinger
4. `reload_app`

---

*Every risk on this list has a clear owner and a clear resolution path. The migration's safety comes from sequencing: do the `.gitignore` first, verify before pushing, move documents one category at a time.*
