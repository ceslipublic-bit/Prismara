# PHASE XIII.3 — Repository Independence Migration Report

**Status: MIGRATION NOT PERFORMED — STOPPED AT THE SECURITY GATE, per explicit Phase XIII.3 instructions ("If any credential remains exposed, stop immediately and report the exact location").**

## 1. Security Verification (evidence-based)

| Check | Result | Evidence |
|---|---|---|
| Live Stripe secret key present in the workspace | **CONFIRMED — still present** | `apps/api/.env` line 3: `STRIPE_SECRET_KEY=sk_live_...` (full value on disk; redacted in this report). Verified via direct grep of the entire workspace (excluding `node_modules`). |
| Key duplicated in documentation (plaintext) | **FIXED THIS PASS** | Was present verbatim in `SECURITY_INCIDENT_VERIFICATION.md` (old line 12) and `REPOSITORY_READINESS_REPORT.md` (old line 53). Both occurrences have been redacted to `sk_live_[REDACTED — rotate immediately]` in this pass. `vault/wiki/APP_EVENT_SUMMARY.md` only ever narrated the incident with the value already elided (`sk_live_...`) — verified, no live value there. |
| Key committed to version control | **NOT APPLICABLE — no VCS exists.** | `git status` at the workspace root returns `fatal: not a git repository (or any of the parent directories): .git`. There is no `.git` directory anywhere in this workspace. Nothing in this workspace has ever been committed to Git here; "committed" history claimed in earlier phase reports could not be verified and should be treated as unverified narrative, not evidence. |
| Environment variables used correctly (not hardcoded in source) | **VERIFIED** | `grep -r "sk_live\|sk_test"` across all non-`node_modules` source (`.js`/`.jsx`) found zero matches in application code. The only on-disk occurrence of a real key value is the intended one: `apps/api/.env`, read via `--env-file=.env` in `apps/api/package.json`'s `dev`/`start` scripts. This is the correct, standard pattern (secret lives in an untracked env file, not in source). |
| Public web exposure today | **NOT FOUND** | `apps/web/public/exports/` (the prior incident's exposure path) does not exist in the current tree. No `.tar.gz`/`.zip` archives exist under `apps/web/public/`. No Express route serves `.env` or repo files statically. |

### Verdict

This is **not** a closed incident. The underlying secret is still the same live key that was, per the prior incident record, briefly served from a public path (`apps/web/public/exports/*.tar.gz`) before deletion. Deleting the exposure point does not undo a key having left the trust boundary — Stripe must be treated as a party that may have observed it. **The key must be rotated in the Stripe dashboard before this can be called a closed/remediated incident.** That action requires Stripe-account access this environment does not have and cannot be performed by an automated coding pass.

**Exact remaining exposure location:** `apps/api/.env`, line 3 (`STRIPE_SECRET_KEY=sk_live_...`). This is the single intended secret store for this key — its presence there is architecturally correct — but the *value itself* is compromised-by-history and must be replaced with a freshly rotated key.

Per the task's explicit stop condition, repository migration has **not** proceeded past this gate.

## 2. Why full "independent Git repository" migration cannot be executed by this tool, even once the key is rotated

Documented here as a factual environment constraint, not a workaround-in-progress:

- This coding environment has no `git init`/`git remote`/`git push` capability exposed to the agent, and no external Git hosting credential. "Migrate into a fully independent Git repository" is an operator/DevOps action (create a new empty repo on GitHub/GitLab/Bitbucket/self-hosted, push this tree, configure CI) that happens outside this sandbox, using the exported source.
- A fixed list of files/directories in this workspace are **read-only to this agent by platform policy** and cannot be deleted or rewritten here, including the exact "Horizon-specific tooling" the task asks to remove: `plugins/visual-editor/`, `plugins/selection-mode/*`, `plugins/session-journal/*`, `plugins/vite-plugin-*`, `pocketbase` binary, `pb_migrations/`, `pb_hooks/superusers*.pb.js`, `.eslintrc*`, `eslint.config.*`, `jsconfig.json`, `vite.config.js`, `tools/generate-llms.js`, `tools/install-missing-components.js`. These were already identified as blocking in `REPOSITORY_AUDIT.md`/`REPOSITORY_READINESS_REPORT.md`, and that finding still holds — no code change in this pass alters it.
- `npm run build` (and `npm run dev`/`start`) are explicitly disallowed for this agent to invoke directly — the sandbox's own lifecycle manager owns the build/dev process (`reload_app` is the only sanctioned entry point). This tool therefore **cannot itself execute** "clean clone → npm install → npm run build" as a self-run verification; see `BUILD_VERIFICATION.md` for what could and could not be verified from source inspection alone.

## 3. What IS confirmed preserved (source inspection, no code changed this pass)

All of the following were verified present in the current tree and were **not modified** in this pass:

- Canonical Editorial Layer: `apps/web/src/content/editorialContent.js`, `editorialSchema.js` — present, unmodified.
- Operational Data Architecture: PocketBase collections per `get_pocketbase_schema` (articles, audio_play_events, contact_requests, donations, newsletter_subscribers, orders, payments, purchases, resonances, site_settings, unified_music_library, users, etc.) — present, unmodified.
- Semantic Knowledge Graph: `apps/web/scripts/generate-graph.mjs`, `apps/web/src/knowledge/graphBuilder.js` — present, unmodified.
- Knowledge Services Layer: `apps/web/src/knowledge/services/*` (10 services) — present, unmodified.
- Resonance Engine: `apps/web/src/resonance/*`, `ResonanceThread.jsx`, `ResonanceCurationPage.jsx`, `resonances` PocketBase collection — present, unmodified.
- Routing: `apps/web/src/App.jsx` route table — unmodified.
- Translations: `src/lib/translations.js` + `LanguageContext` — unmodified.
- SEO metadata: `SEOHead.jsx`, `structuredData.js` — unmodified.
- Documentation: all existing `*.md` at repo root and under `vault/wiki/` — preserved; only the two redactions described in §1 were applied.

## 4. Recommendations (not performed — require operator action outside this tool)

1. **Rotate the Stripe secret key now** in the Stripe dashboard; update `apps/api/.env` with the new value once issued.
2. After rotation, re-run the security grep sweep (`grep -rn "sk_live\|sk_test"` over the full tree) to confirm only the new key exists, only in `apps/api/.env`.
3. Once rotation is confirmed, an operator (with real Git hosting access) should: create a new empty external repository, export this workspace's tree, `git init && git add . && git commit`, add a `.gitignore` covering `apps/api/.env`, `pb_data/`, `node_modules/`, `dist/`, and push.
4. Before that export, decide the disposition of the platform-owned Horizon tooling listed in §2 — those files are needed for this sandbox to keep functioning as a Horizons project but are candidates for removal in an independent deployment; that removal must happen in the external copy, not in this sandbox (removing them here would break the live preview).

## 5. Assumption

It is assumed the git-history claims in earlier phase summaries ("committed", "Git structure", "CODEOWNERS") describe intended/target repository conventions rather than an actual existing `.git` history in this workspace, since no `.git` directory exists here. This report does not rely on that assumption for its security conclusion — the security conclusion rests only on direct file-content evidence.
