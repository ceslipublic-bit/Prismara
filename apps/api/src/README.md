# `apps/api/src/`

**Purpose:** The API Layer — server-side logic for third-party integrations that cannot run in
the browser (Stripe payments, webhooks, and any future outbound integration requiring secrets).

**Responsibilities:**
- Hold API keys and secrets server-side only, read from environment variables.
- Expose routes consumed by the frontend via `apps/web/src/lib/apiServerClient.js`
  (`/hcgi/api` prefix).
- Handle webhook receipt/verification (e.g., Stripe webhooks) that must happen server-side.

**Depends on:** environment variables (`.env`, never committed), the PocketBase server-side escape
hatch (`utils/pocketbaseClient.js`) only when a route genuinely needs server-side PocketBase
access.

**Depended on by:** `apps/web/src/lib/apiServerClient.js` and any page/component that calls it.

**Modification rules:**
- Never hardcode a secret in source — all credentials come from environment variables or a secrets
  manager (see `BACKUP_STRATEGY.md` §4).
- Do not use this layer for plain CRUD or auth that PocketBase already handles, and never for
  sending email (that's a PocketBase `pb_hooks` + mailer task).
- Express does not run scheduled/cron jobs in this hosting model — do not add `setInterval`/queue
  based background work here.
