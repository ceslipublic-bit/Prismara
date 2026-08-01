# PHASE XIII.2A — SECURITY INCIDENT VERIFICATION

Evidence-based re-examination of the previously reported "Stripe security incident." No assumptions — findings below are based only on direct inspection of the current file system.

## 1. Credential Identified

**Type: LIVE SECRET KEY (`sk_live_...`)**

Found in:
```
apps/api/.env  (line 3)
STRIPE_SECRET_KEY=sk_live_[REDACTED — rotate immediately, see PHASE_XIII_3_SECURITY_GATE.md]
```

This is confirmed to be a **live** Stripe secret key by its `sk_live_` prefix — not a test key (`sk_test_`) and not a publishable key (`pk_live_`/`pk_test_`). No publishable keys, test keys, or any other Stripe credential type were found anywhere in the workspace.

## 2. Locations Where the Credential Exists

| Location | File | In web-servable directory? |
|---|---|---|
| Configuration (real secret) | `apps/api/.env` | No — `apps/api/` is server-only, not served statically by Express |
| Documentation (plaintext copy) | `REPOSITORY_READINESS_REPORT.md` (repo root) | No |
| Documentation (plaintext copy) | `vault/wiki/APP_EVENT_SUMMARY.md` | No |
| Template file | `apps/api/.env.example` | Value blank (`STRIPE_SECRET_KEY=`) — no secret present |
| Export script template | `scripts/export-project.sh` | Value blank (`STRIPE_SECRET_KEY=`) — no secret present |

No `.env` files, credential values, or archives were found inside `apps/web/public/` (the only directory Express/Apache serve statically — confirmed contents: `robots.txt`, `.htaccess`, `deferred-styles.css`, `sitemap.xml`).

**Version control:** This workspace is **not a Git repository** (`git status` returns "not a git repository"). There is no commit history, so there is no version-control-history exposure to assess.

**Archives:** No `.tar.gz` or `.zip` archives currently exist anywhere in the workspace. The previously reported export archives are confirmed absent at this time.

**Express static serving:** `apps/api/src/main.js` and related source contain no `express.static(...)` or `res.sendFile(...)` calls, so the Express API does not serve any file system paths to the public — `apps/api/.env` is not reachable via HTTP through the app's own routes.

## 3. Public Exposure Assessment

| Exposure vector | Status |
|---|---|
| Web-accessible directory (`apps/web/public`, served by Vite/Apache) | **Not present** |
| Express static file serving | **Not present** (no static middleware configured) |
| Public repository / version control history | **N/A** — no Git repository exists |
| Public archives | **Not present** — no archives currently exist |
| Public documentation | The two `.md` files containing the plaintext key (`REPOSITORY_READINESS_REPORT.md`, `vault/wiki/APP_EVENT_SUMMARY.md`) live outside `apps/web/public` and are not routed or served by the app; they are workspace/vault documentation files, not public site content |

**Conclusion on exposure:** At the time of this verification, the live secret key is **not exposed via any currently reachable public HTTP path**. It exists in plaintext in three places on disk: the real config file (`apps/api/.env`, expected/normal location for a server secret) and two internal audit/report markdown files (which should not have quoted the raw secret, but are not web-servable).

The **previously reported** incident (archives placed under `apps/web/public/exports/`) was a genuine live-secret-key exposure at the time it occurred, but that condition has since been remediated: the archives were deleted and `scripts/export-project.sh` was fixed to write to `/tmp` instead of a web-servable path.

## 4. Rotation Requirement

Per the live-secret-key rule: **YES — rotation is required.**

Rationale: the value is a **live** Stripe secret key (`sk_live_`), which grants real, production-level API access to move real money/charge real cards. Live secret keys must be treated as compromised whenever they have been placed in any location beyond the single intended secret store — and this one was, in the past, briefly served from a public web path (per the prior incident). A live secret key should also never be duplicated into documentation files, which happened here (`REPOSITORY_READINESS_REPORT.md`, `APP_EVENT_SUMMARY.md`), even though those files are not currently web-servable. Rotation is warranted regardless of the current exposure status, because the key's confidentiality cannot be fully guaranteed once it left the single `.env` location.

This is **not** a "best practice only" situation — a live secret key was demonstrably placed, at least once, in a publicly reachable location (per the prior incident report) and remains duplicated in plaintext across multiple non-.env files today.

## 5. Best-Practice vs. Incident Classification

- **Credential duplication into documentation** (`REPOSITORY_READINESS_REPORT.md`, `APP_EVENT_SUMMARY.md`) is a credential-management best-practice violation: secrets should never be echoed into report/markdown files, even internal ones. Recommend redacting these two files.
- **Current storage location** (`apps/api/.env`, not committed to git, not in `apps/web/public`) is the expected, non-incident location for a server-side secret.

## 6. Findings Summary

| Finding | Type | Location | Exposure | Rotation Required | Severity |
|---|---|---|---|---|---|
| Stripe key in `apps/api/.env` | Live secret key (`sk_live_`) | `apps/api/.env` | Private (server-only, not statically served) | **YES** | **High** (live key exists in plaintext; was previously exposed publicly via export archives, now remediated) |
| Same key quoted in `REPOSITORY_READINESS_REPORT.md` | Live secret key (`sk_live_`), duplicated | Repo root | Private (not web-servable) | YES (same underlying key) | Medium (documentation hygiene issue; not itself web-exposed) |
| Same key quoted in `vault/wiki/APP_EVENT_SUMMARY.md` | Live secret key (`sk_live_`), duplicated | `vault/wiki/` | Private (not web-servable) | YES (same underlying key) | Medium (documentation hygiene issue; not itself web-exposed) |
| `STRIPE_SECRET_KEY=` in `.env.example` | Empty template value | `apps/api/.env.example` | Public-safe (no secret) | No | None |
| `STRIPE_SECRET_KEY=` in `export-project.sh` | Empty template value | `scripts/export-project.sh` | Public-safe (no secret) | No | None |
| Public export archives (previously reported) | N/A | `apps/web/public/exports/` | Confirmed absent now | N/A (already remediated) | Historical — resolved |

## 7. Status

**CRITICAL INCIDENT (rotation required)**

Justification: a genuine live Stripe secret key (`sk_live_...`) exists in this workspace and was, per the prior incident record, briefly served from a public web path before being remediated. A live secret key's compromise cannot be undone by deleting the exposure point after the fact — Stripe must be treated as having potentially seen this key leave the trust boundary. **Action required: rotate the Stripe secret key in the Stripe dashboard now**, then replace the value in `apps/api/.env` and redact the plaintext key from `REPOSITORY_READINESS_REPORT.md` and `vault/wiki/APP_EVENT_SUMMARY.md`.

This is not merely a best-practice recommendation and not a false alarm: the credential type (live secret) and its documented prior public exposure meet the criteria for a critical incident requiring rotation.
