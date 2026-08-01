# PRISMARA — Production Launch Checklist

A single actionable checklist consolidating `LAUNCH_REPORT.md`, `DEPLOYMENT_CHECKLIST.md`, and
`REPOSITORY_HEALTH.md` into the concrete steps a human maintainer runs through to take Prismara
public. Verification-only — no application behavior changes as a result of this document.

## Pre-Launch

- [ ] `git status` clean; `main` up to date (`DEPLOYMENT_CHECKLIST.md` §1)
- [ ] `npm install`, `npm run build`, `npm run lint` all pass cleanly across workspaces
- [ ] All PocketBase migrations present and apply cleanly against a fresh `pb_data`
- [ ] Environment secrets (Stripe, PocketBase) current and rotated if ever previously exposed
      (`STRIPE_CREDENTIAL_UPDATE.md`, `SECURITY_INCIDENT_VERIFICATION.md`)
- [ ] All 14 editorial pages and 5 language variants verified locally
- [ ] Music Library, Audio Player, Donation System, Community, Support flows verified locally

## Infrastructure

- [ ] Hosting target provisioned (static hosting for `dist/`, Node runtime for `apps/api`,
      persistent volume for `apps/pocketbase`) — `DEPLOYMENT_CHECKLIST.md` §2
- [ ] Production domain DNS points at the deployed frontend
- [ ] SSL certificate valid and auto-renewing on the production domain (`LAUNCH_REPORT.md` §3)
- [ ] `/hcgi/api` (or equivalent Express routing) reachable in production

## Repository Health (see `REPOSITORY_HEALTH.md` for detail)

- [ ] `main` branch protection enabled at the hosting platform
- [ ] `v1.0.0` (or current) release tagged per `RELEASE_PROCESS.md`
- [ ] Issue / PR templates added under `.github/` (recommended, non-blocking)

## Post-Launch Verification

- [ ] Homepage and all editorial pages return HTTP 200 in production
- [ ] Pre-rendered HTML/JSON-LD/Open Graph/Twitter Card metadata visible via "view source" before
      JS executes
- [ ] `robots.txt` and `sitemap.xml` publicly reachable and accurate
- [ ] PocketBase health check passes; "Sanctuary Unavailable" fallback does not trigger
- [ ] Admin routes (`/admin/pricing`, `/admin/resonance`) require authentication and correct role
- [ ] Music playback, donation checkout, and translations all exercised end-to-end in production

## Public Repository Readiness (see "Public Launch" below)

- [ ] `LICENSE`, `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`,
      `SUPPORT.md`, `ROADMAP.md` present, current, and cross-referencing correctly
- [ ] `vault/wiki/PRISMARA_MANIFESTO.md` and `GOVERNANCE_INDEX.md` present and internally
      consistent
- [ ] `ARCHITECTURE_OVERVIEW.md` accurately reflects the frozen Version 1.0 architecture

## Operational Readiness

- [ ] `OPERATIONS.md` and `MAINTENANCE_SCHEDULE.md` published and understood by maintainers
- [ ] `KNOWLEDGE_WORKFLOW.md` and `AI_COLLABORATION_PROTOCOL.md` published
- [ ] First backup verification test-restore scheduled (`MAINTENANCE_SCHEDULE.md` §Quarterly)

## Sign-off

Launch is considered complete only when every box above is checked by a human maintainer holding
an Owner or Administrator role (`ADMINISTRATION_MODEL.md`) — no automated or AI process may check
these boxes on the repository's behalf, per `AI_COLLABORATION_PROTOCOL.md`.
