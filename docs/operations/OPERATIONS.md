# PRISMARA — Operations Guide

Companion to `PRODUCTION_READINESS.md`, `BACKUP_STRATEGY.md`, and `DISASTER_RECOVERY.md`. This
document defines *who checks what, how, and how often* — the recurring operational practices that
keep Prismara healthy after launch. See `MAINTENANCE_SCHEDULE.md` for the concrete calendar.

## 1. System Monitoring

- **What to watch:** PocketBase health (`pb.health.check()`, surfaced client-side as the
  "Sanctuary Unavailable" screen in `App.jsx`), PocketBase error log (`pb_data/auxiliary.db`,
  queryable via the `get_pocketbase_errors` tool or hosting-level log access), Express API process
  liveness, frontend Web Vitals (`PerformanceMonitor.jsx`).
- **How:** a human maintainer reviews PocketBase's error log and confirms the health check is
  passing on the production domain. Optionally, configure Hostinger-level uptime monitoring
  against the production domain and the PocketBase health endpoint, as recommended in
  `PRODUCTION_READINESS.md` §5.
- **Escalation:** any sustained outage follows `DISASTER_RECOVERY.md`.

## 2. Backup Verification

- **What:** confirm `pb_data/data.db` and `pb_data/auxiliary.db` snapshots exist per
  `BACKUP_STRATEGY.md` §2 cadence, and that Git remains a clean, pushed source of truth for code
  and canonical content.
- **How:** periodically perform a **test restore** of a `pb_data` snapshot into a non-production
  PocketBase instance and confirm the app boots cleanly against it — the exact procedure in
  `BACKUP_STRATEGY.md` §"Verification" and `DISASTER_RECOVERY.md` Scenario 2.
- **Record:** log the date, snapshot tested, and outcome in the maintainer's operational log (see
  `DECISION_PROCESS.md` §3 for the recording convention already used for incidents).

## 3. Dependency Updates

- **What:** npm dependencies across `apps/web`, `apps/api`, and `apps/pocketbase`'s own update
  mechanism.
- **How:** run `npm audit` across workspaces per `SECURITY.md` §"Dependency hygiene"; apply
  routine version bumps via the workspace-scoped install commands documented in
  `CONTRIBUTING.md` (`npm install <pkg> --workspace apps/web`, never `--prefix`, never a manual
  `package.json` edit). Confirm `npm run lint` and `npm run build` remain green after any bump.
- **PocketBase binary:** update via `apps/pocketbase`'s own `update` script, reviewing release
  notes for breaking or security-relevant changes before upgrading production, per `SECURITY.md`.

## 4. Security Updates

- **What:** dependency CVEs (`npm audit`), rotated credentials, PocketBase access-rule review.
- **How:** address high/critical `npm audit` findings promptly; any credential rotation follows
  `DISASTER_RECOVERY.md` Scenario 4 and is documented in the format used by
  `SECURITY_INCIDENT_VERIFICATION.md`. Never store a rotated secret in Git — only in the hosting
  environment's secret configuration, per `SECURITY.md` and `BACKUP_STRATEGY.md` §4.

## 5. Content Review

- **What:** periodic editorial review of canonical content (`editorialContent.js`) for accuracy,
  coherence, and continued alignment with `EDITORIAL_PRINCIPLES.md`; review of pending Resonance
  Engine submissions at `/admin/resonance` (especially any `author_type: 'ai'` entries, which are
  structurally forced to `review_status: 'pending'` until a human curator acts).
- **How:** a human Editor (per `ADMINISTRATION_MODEL.md` roles) reviews and either accepts or
  rejects pending resonance suggestions and any drafted editorial changes, following the review
  pathway in `EDITORIAL_PRINCIPLES.md`.

## 6. Performance Review

- **What:** Web Vitals trends (notably LCP, flagged as above-target in `PRODUCTION_READINESS.md`
  §2), bundle size drift from new routes/dependencies, pre-render pipeline duration.
- **How:** review `PerformanceMonitor.jsx` telemetry periodically; if LCP regresses further,
  scope a follow-up task for hero-image/asset optimization and above-the-fold bundle trimming
  (already flagged as a known, deferred finding — not introduced by this phase).

## 7. Access Review

- **What:** who currently holds Owner/Administrator/Editor roles (per `ADMINISTRATION_MODEL.md`),
  whether any role assignment is stale (e.g., a departed contributor still holding Administrator).
- **How:** a human Owner periodically audits PocketBase user records' `role` field and revokes
  access no longer needed, per the least-privilege principle in `ADMINISTRATION_MODEL.md`. Record
  each change for auditability, consistent with `CODE_OF_STEWARDSHIP.md` §5.

## Roles Reference

All operational actions above are performed by humans holding the roles defined in
`ADMINISTRATION_MODEL.md` (Owner, Administrator, Editor). AI may assist by drafting audit
summaries, surfacing anomalies, or preparing review checklists, but never performs the
authenticated action itself — see `AI_COLLABORATION_PROTOCOL.md`.

See `MAINTENANCE_SCHEDULE.md` for the concrete recurring calendar implementing this guide.
