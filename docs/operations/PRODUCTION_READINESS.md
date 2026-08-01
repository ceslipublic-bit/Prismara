# PRISMARA — PHASE XIV: Production Readiness

**Purpose:** Consolidated production-readiness reference for the independent Prismara
platform. Documentation-only; verifies existing posture, introduces no new code.

---

## 1. Security Verification

- Secrets (Stripe keys, PocketBase superuser bootstrap, etc.) live only in `.env` files
  and platform-managed configuration — never committed in plaintext to documentation.
  Prior plaintext exposure (Phase XIII.2A) was remediated: credential rotated, references
  redacted from `SECURITY_INCIDENT_VERIFICATION.md` and `REPOSITORY_READINESS_REPORT.md`.
- PocketBase access rules enforce least privilege: public collections are read-only where
  appropriate (`resonances` list/view), writes gated behind
  `@request.auth.role = 'admin'`.
- Admin-only frontend routes (`/admin/pricing`, `/admin/resonance`) are guarded both by
  `ProtectedRoute`/role checks in React and by PocketBase's own server-side access rules —
  UI gating is never the sole enforcement layer.
- AI-authored content (resonance suggestions) is structurally prevented from reaching the
  public site without human approval (`author_type: 'ai'` forces `review_status: 'pending'`).
- No direct third-party API calls are made from the browser with embedded secrets; the
  Express API layer is the boundary for any credentialed outbound call.
- `.htaccess`-based SPA routing and static asset serving carry no server-side execution
  risk beyond standard static hosting.

## 2. Performance Verification

- Route-based code splitting (`React.lazy`) keeps initial bundle size scoped to the
  current page; heavier optional features (ResonanceThread, GraphExplorer) are separately
  chunked and lazy-loaded.
- Build-time static pre-rendering (`prerender.mjs`) delivers meaningful content and full
  SEO metadata before JavaScript executes, improving perceived load and crawlability
  independent of client-side hydration speed.
- The Semantic Knowledge Graph is entirely build-time; zero runtime computation cost is
  added to any page load.
- Known finding: LCP has been observed above the 2.5s target in local session telemetry.
  This is a pre-existing frontend performance characteristic, not introduced by this
  phase; recommended follow-up (separate task) is hero-image/asset optimization and
  further above-the-fold bundle trimming — explicitly out of scope for this
  verification-only phase.

## 3. Backup Strategy

- **Canonical knowledge:** fully covered by Git version history — every change to
  `editorialContent.js` and governance documents is a reviewable, revertible commit.
- **Operational data (PocketBase):** `pb_data/data.db` and `pb_data/auxiliary.db` should
  be included in the hosting provider's regular file-system/volume backup schedule;
  recommend daily snapshots retained on a rolling window appropriate to Hostinger's plan.
  Schema itself is reproducible from `pb_migrations/*.js` independent of any backup.
- **Media/assets:** any uploaded files in PocketBase file storage should be included in
  the same volume backup as `pb_data`.
- **Configuration/secrets:** stored in a secure secrets manager or hosting-provided
  environment configuration, backed up separately from application data, never in Git.

## 4. Disaster Recovery

1. **Total environment loss:** re-clone the Git repository (source of truth), restore the
   latest `pb_data` backup, restore environment secrets, run `npm install && npm run
   build`, redeploy per `DEPLOYMENT_CHECKLIST.md`.
2. **Corrupted PocketBase data only:** restore the most recent `pb_data` snapshot; replay
   any migrations newer than the snapshot from `pb_migrations/`.
3. **Bad deploy / regression:** follow the Rollback Procedures in
   `DEPLOYMENT_CHECKLIST.md` §4 — prefer forward-fix commits over destructive rollbacks
   that would discard operational data collected after the bad deploy.
4. **Credential compromise:** rotate immediately at the provider (e.g., Stripe dashboard),
   update `.env`/hosting secrets, redeploy the Express API service, and document the
   incident per the existing `SECURITY_INCIDENT_VERIFICATION.md` format.
5. Recovery time objective and recovery point objective should be set according to the
   hosting provider's backup frequency; documented here as guidance, not as a specific
   contractual SLA.

## 5. Monitoring and Alerts

- PocketBase runtime/request errors are queryable via its `auxiliary.db` error log —
  operational visibility already available to maintainers without new tooling.
- Frontend performance telemetry (Web Vitals, including LCP warnings) is already emitted
  client-side via `PerformanceMonitor` and should continue to be watched for regressions.
- Recommended (non-blocking, no code added in this phase): configure Hostinger-level
  uptime monitoring against the production domain and the PocketBase health endpoint
  (`pb.health.check()` equivalent) so an outage surfaces the same "Sanctuary Unavailable"
  condition the app already detects client-side.
- Security-relevant events (auth failures, admin actions on `resonances`/pricing) should
  be reviewed periodically by human maintainers as part of ordinary stewardship, per
  `DECISION_PROCESS.md`.

## 6. Support Procedures

- **Tier 1 — Availability/incident:** consult PocketBase and Express logs; follow
  Disaster Recovery §4 above as needed.
- **Tier 2 — Content/editorial:** route through human editorial review per
  `EDITORIAL_PRINCIPLES.md`; no direct production content edits outside of a reviewed
  commit.
- **Tier 3 — Governance/canonical disputes:** escalate to human maintainers per
  `DECISION_PROCESS.md` §5; AI must escalate rather than decide.
- All support actions should be recorded for auditability, consistent with the
  transparency principle in `ARCHITECTURE_PRINCIPLES.md` §8.

---

*This document is verification-only. It records existing posture and recommended
operational practice; it introduces no new application code, dependency, or
architectural change.*
