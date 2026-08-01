# Deployment Workflow

## Model: GitHub is canonical source, Hostinger is the running instance

```
Developer / AI contributor
        │  edits code (locally, in an IDE, or inside Hostinger Horizons)
        ▼
   feature branch  ──PR──►  GitHub main  ──CI (lint+build)──►  tagged release
                                                                     │
                                                                     ▼
                                                        Deploy to Hostinger
                                                    (public_html at current path)
```

## Two supported day-to-day patterns

**Pattern A — GitHub-first (recommended default going forward):**
1. Contributor edits in a local clone or any editor, commits to a feature branch, opens a PR.
2. CI runs lint + build. Human review approves. Merge to `main`.
3. Deployment step (manual at first, see below) syncs `main` onto the Hostinger `public_html` path.

**Pattern B — Horizons-first (still fully valid for fast iteration / AI-assisted sessions):**
1. Edits happen directly in the Hostinger Horizons sandbox (as today).
2. Once a change is verified working (`reload_app` succeeds), it is **pushed back to GitHub**
   (`git add`, `commit`, `push` to a feature branch, then PR) so GitHub stays the record of truth.
3. Do not let Horizons-only changes accumulate unpushed for long — the longer the drift, the
   harder reconciliation becomes.

Both patterns converge on the same rule: **no change is "real" until it's on GitHub `main`.**
Hostinger production should always be reconstructable from a specific GitHub commit/tag.

## Deployment mechanism (practical, not aspirational)

Given Hostinger Horizons controls the app lifecycle directly (`reload_app`-equivalent
restarts, PocketBase migrations applied on restart), the shortest realistic sync path is:

1. **Immediate (manual):** after merging to `main`, pull the latest `main` into the Hostinger
   workspace (`git pull origin main`) and let the platform's own restart pick up the change.
   This requires zero new infrastructure and works today.
2. **Later (automated, optional):** a GitHub Action that, on push to `main`, deploys via
   Hostinger's Git-based deployment feature (if enabled for this hosting plan) or an SSH/rsync
   step. This is an *enhancement*, not a blocker — see `INTENTIONAL_DELAYS.md`.

## PocketBase migrations across environments

Migrations are already file-based (`pb_migrations/*.js`) and applied automatically on restart —
this property is exactly what makes GitHub-as-source safe: the schema travels with the code, and
Hostinger's own migration-on-restart behavior needs no change.

## Rollback

Because `main` is always deployable and tagged releases exist, rollback is: deploy the previous
tag's commit to Hostinger. No database rollback tooling is introduced in this phase — PocketBase
migrations remain forward-only, consistent with current practice.
