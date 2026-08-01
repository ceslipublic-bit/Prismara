# Disaster Recovery

Companion to `BACKUP_STRATEGY.md` and `PRODUCTION_READINESS.md` §4. This document describes how
to recover Prismara from various failure scenarios.

## Recovery Priorities

1. **Canonical knowledge** (editorial content + governance docs) — recovered from Git, always.
2. **Operational data** (PocketBase: contacts, subscribers, play events, community profiles,
   donations, orders, resonances) — recovered from the most recent `pb_data` backup.
3. **Uploaded media** — recovered from the same volume backup as `pb_data`.
4. **Configuration/secrets** — recovered from the secrets manager or hosting environment
   configuration, never from Git.

## Scenario 1 — Total Environment Loss

1. Re-clone the Git repository (source of truth for code, content, governance).
2. Restore the latest `pb_data` backup (see `BACKUP_STRATEGY.md`) to `apps/pocketbase/pb_data`.
3. Restore environment secrets from the secrets manager into `.env` files (never from Git).
4. `npm install && npm run build`.
5. Redeploy per `DEPLOYMENT_CHECKLIST.md`.
6. Run the Post-Deployment Verification checklist in `DEPLOYMENT_CHECKLIST.md` §3.

## Scenario 2 — Corrupted or Lost PocketBase Data Only

1. Stop the PocketBase process.
2. Restore the most recent `pb_data` snapshot.
3. Reapply any migrations newer than the snapshot from `apps/pocketbase/pb_migrations/*.js`
   (PocketBase applies unapplied migrations automatically on start).
4. Restart PocketBase; confirm collections and rules match `database-types.d.ts` / the schema
   tool output.
5. Confirm the "Sanctuary Unavailable" fallback in `App.jsx` no longer triggers.

## Scenario 3 — Bad Deploy / Regression

Follow `DEPLOYMENT_CHECKLIST.md` §4 Rollback Procedures. Prefer forward-fix commits over
destructive rollback, to avoid discarding operational data (contact requests, orders, resonances)
recorded after the bad deploy went live.

## Scenario 4 — Credential Compromise

1. Rotate the affected credential immediately at its provider (e.g., Stripe dashboard).
2. Update the secrets manager / hosting environment configuration — never commit the new value.
3. Redeploy the affected service (typically `apps/api`).
4. Document the incident per the format in `SECURITY_INCIDENT_VERIFICATION.md`.
5. Confirm no plaintext secret remains in any committed file, documentation, or export archive
   (see `MIGRATION_GUIDE.md` §2 for what must never be committed).

## Scenario 5 — Repository (Git) Loss

Because canonical content and governance live in Git, protect the remote with standard provider
redundancy (see `BACKUP_STRATEGY.md` §1). If the remote is lost but a local/mirrored clone exists,
push it to a new remote and continue. If both are lost, the most recent full workspace export
(outside the web-servable root — see `MIGRATION_GUIDE.md` §2 security note) is the fallback source
to re-`git init` from.

## Recovery Objectives

- **RPO (Recovery Point Objective)** and **RTO (Recovery Time Objective)** are governed by the
  hosting provider's backup frequency and are not contractually fixed here — see
  `BACKUP_STRATEGY.md` §4 for the recommended backup cadence that determines them in practice.

## After Recovery

Always run the Post-Deployment Verification checklist (`DEPLOYMENT_CHECKLIST.md` §3) before
considering any recovery complete, and record the incident and outcome for auditability per
`vault/wiki/DECISION_PROCESS.md` §3.
