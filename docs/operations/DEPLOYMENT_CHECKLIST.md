# PRISMARA — PHASE XIV: Deployment Checklist

**Purpose:** Standard operating checklist for deploying Prismara to Hostinger production.
Documentation-only; describes the existing, unchanged deployment path.

---

## 1. Pre-Deployment Verification

- [ ] `git status` clean; all intended changes committed to the repository (source of truth).
- [ ] `npm install` completes cleanly from the repository root (workspaces: `apps/web`,
      `apps/api`, `apps/pocketbase`).
- [ ] `npm run build` completes without error — Vite build, `prerender.mjs`
      (14 pages × 5 languages), `generate-graph.mjs` all succeed.
- [ ] `npm run lint` passes for `apps/web` and `apps/api`.
- [ ] Environment variables reviewed: `apps/api/.env` contains current, rotated secrets
      (Stripe keys, etc.) — never committed in plaintext to documentation or source.
- [ ] PocketBase migrations in `apps/pocketbase/pb_migrations/` are all present and
      applied cleanly against a fresh `pb_data` (schema is reproducible from migrations).
- [ ] Confirm all 14 editorial pages render and all 5 language variants resolve locally.
- [ ] Confirm Music Library, Audio Player, Donation System, Community, and Support flows
      function against a local PocketBase instance.

## 2. Deployment Steps

1. Tag the release commit in Git (source of truth checkpoint).
2. Provision or confirm the Hostinger hosting target (static asset hosting for `dist/`,
   Node runtime for `apps/api`, PocketBase binary + persistent volume for `apps/pocketbase`).
3. Deploy environment secrets to the Hostinger environment (never via source control).
4. Run `npm install` and `npm run build` on the deployment target (or upload prebuilt
   `dist/` artifacts produced from a verified build).
5. Deploy the built static frontend (`dist/`) to the Hostinger web root, with
   `public/.htaccess` in place for SPA route fallback.
6. Start/restart the Express API process (`apps/api`) under the Hostinger Node runtime.
7. Start/restart the PocketBase process, pointed at the persistent `pb_data` volume, and
   confirm all migrations apply automatically on boot.
8. Confirm DNS / domain routing points to the deployed frontend and that `/hcgi/api`
   requests correctly reach the Express service.

## 3. Post-Deployment Verification

- [ ] Load the production domain; confirm the homepage and all 14 editorial pages return
      HTTP 200.
- [ ] Confirm all 5 language variants are reachable and hreflang tags resolve correctly.
- [ ] View page source (not just rendered DOM) to confirm pre-rendered HTML, JSON-LD,
      Open Graph, and Twitter/X Card metadata are present before JavaScript executes.
- [ ] Confirm `robots.txt` and `sitemap.xml` are publicly reachable and accurate.
- [ ] Exercise Music Library playback, Donation flow, Community/Support pages end-to-end.
- [ ] Confirm PocketBase health check succeeds and the app does not show the "Sanctuary
      Unavailable" fallback screen.
- [ ] Confirm admin-only routes (`/admin/pricing`, `/admin/resonance`) correctly require
      authentication and admin role.
- [ ] Spot-check the Semantic Knowledge Graph exports (`graph.json`, `graph.jsonld`, etc.)
      are present in the deployed build output.

## 4. Rollback Procedures

1. Identify the last known-good Git tag/commit.
2. Re-deploy the frontend build artifacts from that commit (`git checkout <tag>` →
   `npm run build` → redeploy `dist/`).
3. Roll back the Express API process to the corresponding commit; restart the service.
4. PocketBase data is additive via migrations — do not roll back `pb_data` unless a
   specific migration is confirmed faulty; prefer forward-fixing migrations over reverting
   the data directory, to avoid losing operational data (contact requests, play events,
   resonances, etc.) recorded after the bad deploy.
5. Verify the rollback target passes the same Post-Deployment Verification checklist above
   before considering the rollback complete.
6. Record the incident, root cause, and rollback outcome per `DECISION_PROCESS.md` §3
   (Record step) for auditability.

## 5. Support Procedures

- Application errors: check PocketBase logs (`get_pocketbase_errors`-equivalent
  operational visibility) and Express API logs first.
- Content/editorial issues: route to human editorial reviewers per
  `EDITORIAL_PRINCIPLES.md` — never hot-patched directly in production without a
  reviewable, attributed commit.
- Governance or canonical-knowledge disputes: escalate per `DECISION_PROCESS.md` §5
  (Escalation) to human maintainers; no automated or AI process may resolve these.
- Security incidents (credential exposure, suspicious auth activity): rotate affected
  credentials immediately, document per the existing incident-verification pattern
  (see `SECURITY_INCIDENT_VERIFICATION.md` for the reference format), and confirm no
  plaintext secrets remain in committed documentation.

---

*This checklist describes the existing, unchanged deployment path. No new infrastructure,
service, or code was introduced to produce it.*
