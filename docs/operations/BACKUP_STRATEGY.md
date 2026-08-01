# Backup Strategy

What is backed up, how, and how often — for every category of data Prismara depends on.

## 1. Repository (Code, Editorial Content, Governance)

- **What:** all application source, `apps/web/src/content/editorialContent.js`, `vault/wiki/*`
  governance documents, PocketBase migrations/hooks, build scripts.
- **How:** Git version history is the backup. Every commit is a recoverable snapshot.
- **Redundancy:** host the canonical remote with provider-level redundancy (e.g., a managed Git
  host); optionally maintain a mirrored remote for extra resilience.
- **Frequency:** continuous — every commit is durable the moment it is pushed.
- **Never included:** `.env*`, `node_modules/`, `dist/`, `pb_data/`, export archives (see
  `MIGRATION_GUIDE.md` §2).

## 2. PocketBase Operational Data

- **What:** `apps/pocketbase/pb_data/data.db` (collections: contact requests, newsletter
  subscribers, site settings, audio play events, page reading events, community profiles,
  donations, orders, payments, purchases, resonances, unified music library) and
  `pb_data/auxiliary.db` (logs).
- **How:** file-system/volume snapshot of the `pb_data` directory.
- **Frequency:** daily, at minimum, on a rolling retention window sized to the hosting plan
  (recommend 7 daily + 4 weekly snapshots as a baseline).
- **Schema recoverability:** the schema itself is always reproducible from
  `pb_migrations/*.js` independent of any data backup — migrations are the schema's source of
  truth, snapshots only carry the data.

## 3. Uploaded Media / Files

- **What:** any files stored via PocketBase file storage (e.g., resonance/media attachments,
  community profile images).
- **How:** included in the same volume backup as `pb_data`, since PocketBase stores uploaded
  files under its data directory.
- **Frequency:** same cadence as PocketBase data backups.

## 4. Configuration and Secrets

- **What:** `apps/api/.env`, `apps/web/.env.local`, `.env.local`, PocketBase encryption key,
  Stripe keys, webhook secrets.
- **How:** stored in a secure secrets manager or hosting-provided environment configuration —
  never in Git, never in a plaintext backup alongside application data.
- **Frequency:** backed up whenever a secret is rotated or added, by the secrets manager itself.
- **Rule:** configuration/secrets backups are kept separate from application data backups, so a
  data restore never accidentally reintroduces a stale credential.

## 5. Governance Documents

- **What:** `vault/wiki/PRISMARA_MANIFESTO.md` and its seven implementing documents, plus this
  Phase XV stewardship document set.
- **How:** covered by Git version history (category 1) — governance documents are ordinary
  version-controlled files, not runtime data.

## 6. Editorial Content

- **What:** `apps/web/src/content/editorialContent.js`, `editorialSchema.js`.
- **How:** covered by Git version history (category 1). Every editorial change is a reviewable,
  revertible commit — see `EDITORIAL_PRINCIPLES.md`.

## Verification

Backups are only useful if restorable. Periodically (recommended: quarterly) perform a test
restore of a `pb_data` snapshot into a non-production PocketBase instance and confirm the
application boots against it cleanly, per `DISASTER_RECOVERY.md` Scenario 2.

See also `LONG_TERM_ARCHIVING.md` for retention beyond the operational backup window.
