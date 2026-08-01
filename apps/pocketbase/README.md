# `apps/pocketbase/`

**Purpose:** The Persistence Layer — PocketBase (SQLite-backed) server providing auth, database,
file storage, and realtime subscriptions for all Operational Data.

**Contains:**
- `pocketbase` binary and `.pocketbase-version` (platform-managed, read-only).
- `pb_migrations/*.js` — the schema's source of truth; every collection/field/rule change is a
  migration file, applied automatically on start.
- `pb_hooks/*.pb.js` — server-side event hooks (mailer, verification email, superuser bootstrap)
  and access-control logic.
- `pb_data/` — runtime SQLite databases (`data.db`, `auxiliary.db`) — never committed to Git.

**Responsibilities:**
- Own all Operational Data: contact requests, newsletter subscribers, site settings, audio play
  events, page reading events, community profiles, donations, orders, payments, purchases,
  resonances, unified music library.
- Enforce access rules (who can read/write each collection) at the schema level, not only in the
  frontend.

**Depends on:** nothing else in the repository at runtime (self-contained binary + SQLite).

**Depended on by:** `apps/web/src/lib/pocketbaseClient.js` (frontend), `apps/api/src/utils/pocketbaseClient.js`
(server-side escape hatch).

**Modification rules:**
- Schema changes are **migration files only** — never mutate schema via a runtime API call.
- Never write a migration for `_superusers` (provisioned separately by the sandbox/host).
- Never commit `pb_data/` — see `BACKUP_STRATEGY.md` for how its contents are backed up instead.
- The `pocketbase` binary, `.pocketbase-version`, and superuser bootstrap hooks are platform-owned
  and read-only in this environment.
