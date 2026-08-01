# Migration Strategy

*Transmission I — Canonical Repository Audit & Migration*

This document is the step-by-step migration plan for moving Prismara from a Hostinger Horizons-only sandbox to a GitHub-canonical, Hostinger-deployed repository. Every step preserves existing functionality. No application code changes are required.

---

## Governing Principle

**No change is "real" until it exists on GitHub `main`.** After the migration, every edit — whether made inside Horizons or in a local clone — must be committed and pushed to GitHub to count as part of the permanent record. The live Hostinger site should always be reconstructable from a specific GitHub commit.

---

## Phase 1: IMMEDIATE — Version Control Baseline

*Do these in a single session. Estimated effort: 2–3 hours. No downtime required.*

### Step 1.1 — Create `.gitignore` (before anything else)

**Why first:** A careless `git add .` without a `.gitignore` would commit database files, `node_modules`, and production secrets. This step must precede initialization.

```
# .gitignore — minimum safe set
node_modules/
dist/
.env
.env.local
apps/api/.env
apps/api/.env.production
apps/web/.env.local
apps/pocketbase/pb_data/
*.log
.DS_Store
Thumbs.db
```

Add `.env.example` files to `apps/api/` and `apps/web/` documenting required variables without real values. This ensures any future contributor knows exactly what environment variables are needed without storing secrets in the repository.

### Step 1.2 — Initialize git and make the baseline commit

```bash
cd /path/to/public_html
git init
git add .
git status          # Review carefully — no .env or pb_data/ should appear
git commit -m "chore: initialize repository — v1.0-foundation baseline

Transmission I: first commit establishes the complete Prismara foundation
as documented in FOUNDATION.md. Architecture frozen at Version 1.0 (Phase XIX).
No secrets committed. pb_data/ excluded."
```

**Verify before committing:** run `git status` and `git diff --cached --name-only` to confirm no unexpected files (especially `apps/api/.env`, `apps/pocketbase/pb_data/`) are staged.

### Step 1.3 — Tag the baseline

```bash
git tag -a v1.0-foundation -m "Version 1.0 Foundation — Phase XIX architecture freeze"
```

This tag marks "this is the stable contract Prismara launches version control with" — not a new milestone, but the documented frozen baseline.

### Step 1.4 — Create the GitHub repository

- Repository name: `prismara` (or `prismara-quest`)
- Visibility: **private** initially
- Default branch: `main`
- Do not initialize with a README (the local repo has everything)

```bash
git remote add origin https://github.com/<org>/prismara.git
git push -u origin main
git push origin v1.0-foundation
```

### Step 1.5 — Enable branch protection on `main`

Via GitHub repository settings:
- Require pull request before merge
- Require at least 1 approval
- Require status checks to pass (add CI in Step 1.6)
- No direct pushes to `main`

### Step 1.6 — Add minimal CI workflow

Create `.github/workflows/ci.yml`:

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

### Step 1.7 — Verify the pipeline end-to-end

Make a trivial change (add one sentence to `README.md`), commit it to a feature branch, open a PR, confirm CI runs, merge, then `git pull` in the Hostinger workspace. If the app continues to run correctly after `reload_app`, the pipeline is proven.

**Exit criteria for Phase 1:**
- [ ] No secrets in GitHub
- [ ] `pb_data/` not committed
- [ ] `node_modules/` not committed
- [ ] `v1.0-foundation` tag exists on GitHub
- [ ] Branch protection active on `main`
- [ ] CI passes on a test PR
- [ ] One full merge-to-deploy cycle completed manually

---

## Phase 2: SOON — Documentation Organization

*Do within 1 month. Estimated effort: 3–5 hours. No application code impact.*

**Why these belong here:** The `.gitignore` and GitHub baseline are working and trusted. Now it is safe to reorganize the documentation — the git history will preserve every move, so nothing is permanently lost. This phase requires no application code changes.

### Step 2.1 — Create docs/ hierarchy

Create the directory structure defined in `PROPOSED_REPOSITORY_STRUCTURE.md`:

```
docs/
  architecture/
  philosophy/
  operations/
  governance/
  knowledge/
  phase-reports/
  transmission-i/
```

### Step 2.2 — Move phase reports out of root

Move all phase-specific reports (`PHASE_III_MIGRATION_REPORT.md`, `PHASE_XIX_COMPLETION_REPORT.md`, `LAUNCH_REPORT.md`, verification reports, etc.) to `docs/phase-reports/`. These are historical records, not reference documents.

```bash
git mv PHASE_III_MIGRATION_REPORT.md docs/phase-reports/
git mv PHASE_XIX_COMPLETION_REPORT.md docs/phase-reports/
# ... etc.
```

### Step 2.3 — Move operational docs to docs/operations/

`OPERATIONS.md`, `MAINTENANCE_SCHEDULE.md`, `BACKUP_STRATEGY.md`, `DISASTER_RECOVERY.md`, `PRODUCTION_READINESS.md`, `LONG_TERM_ARCHIVING.md`, `DEPLOYMENT_CHECKLIST.md`.

### Step 2.4 — Move philosophy docs to docs/philosophy/

The canonical philosophy library (28 phases of work): `THE_LIVING_QUESTIONS.md`, `EXPERIENCE_PHILOSOPHY.md`, `CANON_OF_DELIBERATE_BOUNDARIES.md`, and all related documents.

### Step 2.5 — Move architecture docs to docs/architecture/

`ARCHITECTURE_OVERVIEW.md`, `KNOWLEDGE_OBJECT_SCHEMA.md`, `KNOWLEDGE_RELATIONSHIPS.md`, `RESONANCE_LAYER.md`, `LIVING_KNOWLEDGE_IMPLEMENTATION.md`.

### Step 2.6 — Move governance docs from vault/wiki/ to docs/governance/

`PRISMARA_MANIFESTO.md`, `AI_MANIFESTO.md`, `AI_CONTRIBUTING.md`, `HUMAN_CONTRIBUTING.md`, `DECISION_PROCESS.md`, `EDITORIAL_PRINCIPLES.md`, `GOVERNANCE_INDEX.md`, `ADMINISTRATION_MODEL.md`.

The `vault/wiki/skills/` directory (platform-owned, read-only) remains in place.

### Step 2.7 — Archive Transmission I documents

Move all 8 Transmission I deliverables to `docs/transmission-i/`.

### Step 2.8 — Update README.md with navigation

Add a brief "Repository Navigation" section to `README.md` pointing to `FOUNDATION.md` and the `docs/` hierarchy.

**Exit criteria for Phase 2:**
- [ ] Root directory contains ≤ 15 files (down from 137+)
- [ ] Every document is in a named subdirectory that describes its purpose
- [ ] `README.md` navigates the new structure
- [ ] All git history preserved via `git mv`
- [ ] No links broken in documents that reference each other (spot-check key cross-references)

---

## Phase 3: LATER — Documentation Consolidation

*Do within 3 months. Estimated effort: 4–8 hours. Requires editorial judgment.*

**Why these belong later:** Consolidation means reading multiple documents and making editorial decisions about which material is canonical. This is careful intellectual work, not mechanical reorganization. Doing it before the structure is stable would be premature.

### Step 3.1 — Consolidate architecture documents

Three documents cover overlapping territory: `ARCHITECTURE.md`, `ARCHITECTURE_OVERVIEW.md`, and `ARCHITECTURE_PRINCIPLES.md`. Consolidate into one definitive `docs/architecture/ARCHITECTURE_OVERVIEW.md`. Archive the others in `docs/phase-reports/`.

### Step 3.2 — Consolidate deployment documents

Four deployment documents: `DEPLOYMENT.md`, `DEPLOYMENT_WORKFLOW.md`, `DEPLOYMENT_CHECKLIST.md`, and `DEPLOYMENT_INTEGRATION.md`. Consolidate into one `docs/operations/DEPLOYMENT.md` covering both procedure and reference. Archive others.

### Step 3.3 — Consolidate experience philosophy documents

Six documents cover the experience philosophy. Consolidate into one authoritative `docs/philosophy/EXPERIENCE_PHILOSOPHY.md`. This already exists as the canonical version — absorb the additive content from the others and archive.

### Step 3.4 — Add automated deployment (optional, if warranted)

If manual `git pull` on the Hostinger workspace has proven reliable across multiple cycles, investigate Hostinger's Git-based deployment integration. Automate only if the manual step has caused a real incident — not before.

### Step 3.5 — Consider public repository visibility

Review the repository for anything that should not be public (incident reports, internal operational details). When ready, flip to public per `COMMUNITY_LAUNCH_PLAN.md`. This is a communications decision as much as a technical one.

**Exit criteria for Phase 3:**
- [ ] No more than one authoritative document per major topic
- [ ] Every archived/superseded document lives in `docs/phase-reports/` with a note in its header pointing to the canonical replacement
- [ ] Cross-references in active documents are updated to point to canonical locations
- [ ] Repository passes a "new contributor reading test": someone unfamiliar can navigate from `README.md` to the answer to any major question in under 10 minutes

---

## What Never Changes

Throughout all three phases:
- `apps/web/src/` is untouched
- `apps/api/src/` is untouched
- `apps/pocketbase/pb_migrations/` is untouched
- `apps/pocketbase/pb_hooks/` is untouched
- The frozen Version 1 architecture (no ADR = no change)
- The PocketBase migration discipline (schema changes only via migration files)
- The live visitor experience

---

*Migration that requires no code changes and no downtime is the definition of a safe migration. Every step above meets that definition.*
