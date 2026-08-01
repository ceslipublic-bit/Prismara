# Administration Model

Defines Prismara's role-based administrative model, built entirely on the platform's existing
authentication mechanism (PocketBase auth) — no separate admin system, no hardcoded accounts, no
embedded credentials.

## Authentication

All administrators authenticate through the existing PocketBase auth flow used by every user
(`apps/web/src/lib/pocketbaseClient.js`, `AuthContext.jsx`). There is no separate login path for
admins. Admin status is a **role**, not a separate identity system.

## Roles

| Role | Capabilities |
|---|---|
| **Owner** | Full authority: governance amendments (per `DECISION_PROCESS.md`), all Administrator capabilities, can grant/revoke any role. |
| **Administrator** | Manage site settings, pricing (`/admin/pricing`), user roles below Owner, review/moderate operational data. |
| **Editor** | Propose and, once reviewed, publish canonical editorial content changes; curate Resonance Engine entries (`/admin/resonance`). |
| **Contributor** | Submit changes via pull request / proposal; cannot publish directly to canonical content or production. |
| **Viewer** | Read-only access to any admin-facing views they're granted visibility into; the default for authenticated non-privileged users. |

## Where Role Is Stored

Role lives as a field on the PocketBase user record (already referenced by the existing
`ProtectedRoute requireAdmin` pattern in `App.jsx` and `AuthContext.jsx`). Role changes are made
by an Owner/Administrator through the normal PocketBase-backed UI or admin API — never by editing
a config file or hardcoding a user id in source.

## Enforcement — Two Layers, Always Both

1. **Server-side (authoritative):** PocketBase collection access rules gate reads/writes by role
   (e.g., `@request.auth.role = 'admin'`), exactly as already used for the `resonances` collection
   and pricing data. This is enforced regardless of what the frontend does.
2. **Client-side (UX only):** `ProtectedRoute`/role checks in React hide admin UI from users who
   lack the role, and redirect appropriately. This is never the sole enforcement layer — see
   `PRODUCTION_READINESS.md` §1.

## Hard Rules

- **No hardcoded accounts.** Every administrator is a real PocketBase auth user with a role field
  — never a special-cased email/password or bypass check in source.
- **No embedded credentials.** Nothing in source, documentation, or UI ever contains a real
  password, API key, or token. All secrets live in environment variables or a secrets manager
  (`BACKUP_STRATEGY.md` §4).
- **Least privilege by default.** New users default to Viewer/Contributor; elevation to
  Editor/Administrator/Owner is an explicit, auditable action by an existing Owner/Administrator.
- **Auditability.** Role changes and admin actions on canonical content, pricing, or resonance
  moderation should be traceable (PocketBase record timestamps/author fields, Git history for
  content changes) — consistent with `CODE_OF_STEWARDSHIP.md` §5.

## Relationship to AI Workflow

AI systems never hold an administrative role and never authenticate as an administrator. AI may
draft content or moderation suggestions; only a human Editor/Administrator/Owner account performs
the authenticated approval or publish action, per `AI_WORKFLOW.md`.
