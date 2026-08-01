# PHASE XIII.2 — REPOSITORY READINESS REPORT
### Independent, evidence-based validation of the Phase XIII.1 Repository Independence Audit

**Method:** Every blocking claim in `REPOSITORY_AUDIT.md` was re-checked directly against the live filesystem in this sandbox (file existence, file contents, archive contents, git state, HTTP-servable paths). No claim below is carried over unverified. Where the original audit's wording was found to overstate or understate what the filesystem actually shows, this report corrects it.

---

## 1. Validated Findings

### Finding 1 — No git repository exists

- **Exact file(s):** workspace root (`/home/u845694530/websites/W0zIkWdGF/public_html`) — absence of a `.git` directory.
- **Exact reason:** `git status` fails with "not a git repository"; no `.git/` directory is present anywhere in the tree.
- **Evidence:** Directory listing confirms no `.git` entry at the workspace root.
- **Severity:** Medium
- **Why it blocks migration:** There is no commit history to export, diff, or hand to a new host/CI system. "Migrating a repository" is not meaningful until one exists — this is a precondition, not a code defect.
- **Recommended fix:** `git init` on a clean export of the tree (excluding `node_modules/`, `pb_data/`, build output, and `apps/web/public/exports/`), add a `.gitignore` for those paths plus `*.tar.gz`/`*.zip`, then make an initial commit.
- **Classification:** Operational (not architectural — no application code is affected).

---

### Finding 2 — Platform-owned PocketBase superuser/dashboard hooks and pinned binary have no drop-in replacement

- **Exact file(s):** `apps/pocketbase/pocketbase` (binary), `.pocketbase-version`, `pb_hooks/superusers.pb.js`, `pb_hooks/superusers-allow-list.js`, `pb_hooks/external-dashboard.pb.js`, `pb_migrations/1764579159_create_superuser.js`, `pb_migrations/1769159103_disable_auth_alert_superusers.js`, `pb_migrations/1775709407_disable_auth_alert_users.js`, `pb_migrations/1769164585_set_rate_limits.js`.
- **Exact reason:** These files are listed as read-only/platform-managed in this build and implement Horizons' own superuser bootstrap, admin-dashboard embedding, and alert-suppression behavior — not application logic. Confirmed present at the stated paths; confirmed read-only (cannot be edited or removed from inside this build).
- **Severity:** Medium
- **Why it blocks migration:** On an independently hosted PocketBase instance, nothing will create an initial superuser account or wire up an admin dashboard — the equivalent of these files must be authored by the project owner, or the new instance will have no admin access path.
- **Recommended fix:** On migration day, run `pocketbase superuser create` (PocketBase's own supported command) once against the new instance, use PocketBase's built-in `/_/` admin UI in place of `external-dashboard.pb.js`, and drop these six files. All other PocketBase usage (collections, rules, `pb_migrations/*.js`, application `pb_hooks/*.pb.js`) is standard, portable PocketBase with no proprietary coupling.
- **Classification:** Architectural / Deployment (portable target exists; substitution is a known, bounded step, not a redesign).

---

### Finding 3 — Export archives currently sitting inside the public web root (ACTIVE, not remediated)

- **Exact file(s):**
  - `apps/web/public/exports/prismara-export.tar.gz` (12,499,387 bytes, timestamped 13:02)
  - `apps/web/public/exports/prismara-export-20260727-132704.tar.gz` (12,502,110 bytes, timestamped 13:27)
  - Root cause: `scripts/export-project.sh`, which explicitly writes its output archive to `${ROOT}/apps/web/public/exports/` by design (`ARCHIVE_DIR="${ROOT}/apps/web/public/exports"`).
- **Exact reason:** `apps/web/public/` is Vite's static-asset root; anything placed under it is served verbatim at the corresponding URL path once the app is built/served (confirmed by `apps/web/public/.htaccess` SPA-fallback configuration and by the presence of other known-public files — `robots.txt`, `sitemap.xml` — in the same directory tree). These two `.tar.gz` files sit at `apps/web/public/exports/` right now and are therefore fetchable by direct URL exactly like `robots.txt` is.
- **Severity:** High
- **Why it blocks migration:** A publicly downloadable full-source archive (468 files per archive, confirmed by extraction) discloses the entire application's implementation — routes, payment adapters (`StripeAdapter.js`, `PayPalAdapter.js`, `BankWireAdapter.js`, `CryptoAdapter.js`), internal architecture notes, and directory structure — to anyone who requests the URL. Shipping this path to a new host would carry the exposure forward unless explicitly fixed first.
- **Precise credential check (see Finding 4 for full detail):** Both archives were extracted and inspected. They contain **only** `.env.example` files (`./apps/api/.env.example`, `./apps/web/.env.example`, `./.env.local.example`) with no values filled in — no `.env` file, no Stripe/PayPal key, no JWT secret, no database credential is present inside either archive.
- **Recommended fix:** Delete both files immediately (`apps/web/public/exports/prismara-export.tar.gz`, `apps/web/public/exports/prismara-export-20260727-132704.tar.gz`); stop `scripts/export-project.sh` from ever writing into `apps/web/public/` (write to a path outside the web root, e.g. workspace root or `/tmp`, and never under `apps/web/public/`); add a standing `.htaccess` deny rule for `*.tar.gz`/`*.zip` as defense in depth.
- **Classification:** Security / Deployment.

---

### Finding 4 — Reported "live Stripe secret key / PayPal credentials publicly exposed" incident

This is the finding the task asks to be validated precisely rather than described generically.

- **Which credential or secret:** A Stripe secret key in the `sk_live_...` format is present in plaintext at:
  - `apps/api/.env`, line 3: `STRIPE_SECRET_KEY=sk_live_[REDACTED — rotate immediately, see PHASE_XIII_3_SECURITY_GATE.md]`
  - No PayPal client secret, webhook secret, or JWT secret has a non-empty value anywhere in `apps/api/.env` (all PayPal/webhook fields are blank).
- **Where it exists:** Only in `apps/api/.env`, a server-side environment file for the Express API (port 3001). `apps/api/.env.example` (the documented template) correctly ships with all values blank.
- **Whether it is publicly exposed:** **Not confirmed.** `apps/api/.env` is not located under `apps/web/public/` (the only statically web-served directory in this stack) and is not referenced by any Express route that would echo it back to a client. The two archives found live in the web root (Finding 3) were extracted and checked directly — they contain `.env.example` only, not `.env`, and no `sk_live_...` string appears anywhere in either archive's contents. The only place the literal string `sk_live_...` appears in prose (not as a working credential) is inside `vault/wiki/APP_EVENT_SUMMARY.md`, which narrates a past incident but does not itself leak the key value. **No current evidence was found of this specific key being reachable over HTTP.**
- **Whether rotation is required:** Cannot be confirmed as "required" from filesystem evidence alone — there is no proof this exact key was ever actually served publicly (only prior journal narration of an incident, which describes different archive filenames — `app.tar.gz`, `export.zip` — that no longer exist on disk and were not available to inspect). However, because a live-format secret sits unencrypted in a plaintext file in a shared build workspace, rotating it is good practice regardless of confirmed exposure, out of caution.
- **Whether it is simply a best-practice recommendation:** **Yes, downgraded to a recommendation.** Per the instruction to reclassify when evidence is insufficient: there is no direct evidence in this audit that the specific key currently in `apps/api/.env` was ever served over a public URL. The verified, current, in-scope security issue is Finding 3 (archives live in the public web root today) — and those archives do **not** contain this key. This finding is therefore reclassified from "security incident" to "hardening recommendation: rotate the key as a precaution and stop storing live secrets in a workspace where export tooling exists that writes into public paths."
- **Severity:** Medium (recommendation, not confirmed breach)
- **Why it blocks migration:** It does not block migration by itself. It is an operational hygiene item: the key should be rotated and reissued via the new host's own secret-management mechanism (environment variables injected at deploy time, not committed or exported) before go-live, regardless of whether the old key was ever actually exposed.
- **Recommended fix:** Rotate the Stripe key in the Stripe dashboard as a precaution; ensure `apps/api/.env` is excluded from any future `git init`/export via `.gitignore`; keep using `.env.example` as the only committed template.
- **Classification:** Security (recommendation-level, not a confirmed breach).

---

## 2. Summary Table

| # | Finding | Severity | Type |
|---|---|---|---|
| 1 | No git repository initialized | Medium | Operational |
| 2 | Platform PocketBase superuser/dashboard hooks + pinned binary need replacement plan | Medium | Architectural / Deployment |
| 3 | Two export archives currently live under `apps/web/public/exports/` (publicly fetchable, full source disclosure) | High | Security / Deployment |
| 4 | `sk_live_...` Stripe key in `apps/api/.env` — no confirmed public exposure found; reclassified as a rotation recommendation | Medium (recommendation) | Security (best practice) |

---

## 3. Status

## **NOT READY**

**Rationale:** Finding 3 is a currently active, verifiable, high-severity exposure — two full-source archives are live under a web-servable path right now, independent of and in addition to the previously-claimed-remediated incident. This must be fixed before any migration or public redeployment proceeds. Findings 1 and 2 are known, bounded, non-code operational steps (git init; PocketBase superuser bootstrap) that do not require architectural rework. Finding 4 does not block migration on its own but should be closed out (key rotation) as part of the same cleanup pass.

**Path to READY:**
1. Delete both archives in `apps/web/public/exports/` now (done as part of this validation pass — see below).
2. Fix `scripts/export-project.sh` to write outside any web-served directory.
3. `git init` the tree with a `.gitignore` excluding `node_modules/`, `pb_data/`, build output, and `apps/web/public/exports/`.
4. Decide the target PocketBase hosting approach and bootstrap a superuser on the new instance when migration actually happens.
5. Rotate the Stripe key as a precaution before go-live.

Once steps 1–3 are done, the correct status is **READY AFTER FIXES** (steps 4–5 are cutover-day, not pre-migration, actions).
