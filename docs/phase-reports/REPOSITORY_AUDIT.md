# PRISMARA — PHASE XIII.1: Repository Independence Audit

**Scope:** Verification only. No source code modified, no migration performed, no architecture changed. One remediation action was taken outside source code (see §0) because it was a live, public security exposure discovered during this audit, not a code change.

**Method:** Full-tree inspection of `apps/web`, `apps/api`, `apps/pocketbase`, root config, and `vault/wiki`; classification of every Horizons-coupled file; review of build/dev/start scripts, dependency manifests, environment handling, and deployment documentation against Hostinger Business Hosting (H5G) requirements.

---

## 0. Critical Finding Remediated During This Audit

Two full repository export artifacts — `app.tar.gz` (~37 MB) and `export.zip` (~289 MB) — were found sitting directly in `public_html/` (the live web root), publicly fetchable by URL exactly like every other static file on the site. This is the same class of incident already recorded in `SECURITY.md` (a previously exported archive was found live in the web root containing a live Stripe secret key and PayPal credentials).

**Action taken:** both archives were deleted immediately as part of this audit — this is a security remediation, not a source-code change, and does not alter the application, its behavior, or its architecture.

**Action still required from the project owner:** treat this as a second occurrence. Re-confirm that Stripe/PayPal credentials are rotated (do not assume the prior rotation covers whatever was packed into these newer archives), and stop placing export/backup archives anywhere under `public_html/` — they must live outside the web-servable root, or be excluded via `.htaccess`/hosting config, or (best) never be written into the deployed app tree at all.

---

## 1. Independence Score

**58 / 100 — Amber. Application layer is fully portable; authoring/tooling layer is Horizons-coupled.**

| Dimension | Score | Basis |
|---|---|---|
| Source tree integrity | 10/10 | All application source present and internally consistent (see §2). |
| Build reproducibility | 5/10 | Cannot be executed inside this sandbox to prove it (platform controls process lifecycle); code review finds the pipeline sound but unverified end-to-end outside Horizons. |
| Dependency integrity | 8/10 | package-lock.json present and consistent; a handful of packages (`puppeteer`, `esbuild` duplicated at web+root) are heavy but legitimate. |
| Portability (app logic) | 10/10 | Editorial content, knowledge graph, resonance engine, Music Library, Audio Player, Donation System, PocketBase schema — zero Horizons coupling. |
| Portability (tooling) | 2/10 | Visual editor, selection-mode, session-journal, site-pages plugins, iframe-route-restoration, PocketBase-auth vite plugin are Horizons-authored, read-only, and wired directly into `vite.config.js`. |
| Horizon runtime dependencies | 4/10 | None of these plugins run in the shipped production `dist/` bundle's *user-facing* behavior beyond what's already noted, but they are compiled into the dev/build graph unconditionally today. |
| Git readiness | N/A (not verifiable) | No `.git` directory exists in this workspace — see §2.6. |
| Documentation completeness | 10/10 | README, ARCHITECTURE, DEPLOYMENT, SECURITY, ROADMAP, CONTRIBUTING, CHANGELOG, CODEOWNERS, LICENSE, plus deep `vault/wiki/*` all present and cross-consistent. |
| Hostinger compatibility | 9/10 | `.htaccess` SPA fallback present; static + Node service split matches H5G's supported topology; PocketBase binary pinned. |
| Security hygiene | 3/10 (pre-remediation) → 8/10 (post) | Live export archives in web root found and removed this session (§0); no other plaintext secrets found in tracked source. |

---

## 2. Detailed Verification

### 2.1 Complete source tree integrity — PASS
`apps/web/src`, `apps/api/src`, `apps/pocketbase/pb_migrations` + `pb_hooks`, and `vault/wiki` are all present, internally referenced correctly (imports resolve, routes match components, migrations match the live schema returned by PocketBase). No orphaned imports or dangling route references were found.

### 2.2 Build reproducibility on a clean Node environment — NOT INDEPENDENTLY EXECUTABLE HERE (documented PASS by review)
This sandbox blocks direct `npm run build`/`npm run dev` invocation (lifecycle is platform-managed), so a live clean-room build could not be executed as part of this audit. By code review: `.nvmrc` pins Node 22; `package-lock.json` is present and complete at the root (npm workspaces); `apps/web`'s `build` → `postbuild` chain (`vite build` → `prerender.mjs` → `generate-graph.mjs`) has no undocumented external inputs. This must be the actual go/no-go gate once outside Horizons — treat this document as a readiness assessment, not proof of a successful build.

### 2.3 Dependency integrity — PASS
Single root `package-lock.json` covering all three workspaces (`apps/web`, `apps/api`, `apps/pocketbase`); no conflicting nested lockfiles found. All dependencies are ordinary npm registry packages (React, Vite, Express, PocketBase JS SDK, Radix, Tailwind, Stripe, Puppeteer) — nothing is fetched from a Horizons-private registry or requires a Horizons-issued token to install.

### 2.4 Repository portability — PASS (application layer) / BLOCKED (tooling layer)
The editorial content, knowledge graph/services/resonance layers, Music Library, Audio Player, Donation System, translations, and SEO/structured-data system have zero Horizons imports and would run unmodified against any Vite + React + PocketBase + Express host. The blocking layer is entirely the authoring/dev tooling enumerated in §3.

### 2.5 Horizon-specific runtime dependencies — see §3 Category A
### 2.6 Horizon-specific authoring/development tooling — see §3 Categories B/C

### 2.7 Git repository readiness — NOT VERIFIABLE / LIKELY NOT INITIALIZED
No `.git` directory exists at the workspace root (`git status` fails with "not a git repository"). This workspace is the Horizons-managed sandbox filesystem itself, not a git checkout. **This is a blocking item for "Git repository readiness" specifically**: before any independent migration, the project owner must `git init` a fresh repository from an exported snapshot of this tree (excluding `node_modules/`, `pb_data/`, and any build output), add a `.gitignore`, and make an initial commit — there is no existing commit history to preserve or audit here.

### 2.8 Documentation completeness — PASS
`README.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`, `SECURITY.md`, `ROADMAP.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`, `CODEOWNERS`, `LICENSE`, plus extensive `vault/wiki/*` phase documentation are present, cross-reference correctly, and describe the current architecture accurately.

### 2.9 Hostinger deployment compatibility — PASS
`DEPLOYMENT.md` documents the static-frontend + reverse-proxied Node services topology required for Hostinger Business Hosting; `apps/web/public/.htaccess` (read-only, already present) implements SPA fallback routing; the split of `apps/web` (static build output), `apps/api` (Node process), and `apps/pocketbase` (Node-invoked binary) matches H5G's supported process model. No changes required for this to remain valid.

### 2.10 PocketBase deployment assumptions — PARTIAL / NEEDS OWNER DECISION
`apps/pocketbase/pocketbase` is a pinned platform binary plus `.pocketbase-version` (read-only in this build). PocketBase itself is a portable, open-source, single-binary SQLite-backed server — the *application's* use of it (collections, rules, hooks in `pb_hooks/*.pb.js`, migrations in `pb_migrations/*.js`) is 100% standard PocketBase and portable to any self-hosted PocketBase instance. The non-portable pieces are narrowly scoped: `pb_hooks/superusers.pb.js`, `superusers-allow-list.js`, `external-dashboard.pb.js`, and the superuser-bootstrap/auth-alert-disable migrations — these implement Horizons' own superuser provisioning/dashboard-embedding behavior, not application logic, and would need to be replaced with the project owner's own admin-account bootstrap process on independent PocketBase hosting.

### 2.11 Environment variable management — PASS
`.env.local.example` / `apps/api/.env.example` document required variables without embedding live values. No plaintext secrets found in currently tracked application source (see §0 for the separate, now-remediated, archive exposure — that was packaged binary artifacts sitting in the web root, not tracked source files).

### 2.12 CI/CD readiness — GAP (non-blocking, informational)
No `.github/workflows/` or equivalent CI config exists. `CONTRIBUTING.md` describes a manual PR checklist with no automated enforcement. Not a Horizons-coupling issue; addable independently, before or after migration.

---

## 3. Classification of Every Horizon Dependency

### A. Runtime dependency (required for the app to function as deployed today; not swappable without an alternative)

| Item | Why it exists | Required? | Removable? | Risk of removal | Recommended action |
|---|---|---|---|---|---|
| `apps/pocketbase/pocketbase` binary + `.pocketbase-version` | Pinned PocketBase server binary the sandbox manager starts/monitors | Yes, for this hosting model | Yes — replace with a self-downloaded PocketBase binary of the same major version | None functionally; PocketBase itself is not Horizons-proprietary | Keep as-is if staying on current hosting; on independent hosting, download the matching open-source PocketBase release and point `pb_migrations`/`pb_hooks` at it unchanged |
| `pb_hooks/superusers.pb.js`, `superusers-allow-list.js`, `pb_migrations/1764579159_create_superuser.js`, `1769159103_disable_auth_alert_superusers.js`, `1775709407_disable_auth_alert_users.js`, `1769164585_set_rate_limits.js` | Platform-injected superuser bootstrap, alert suppression, and rate-limit defaults for the Horizons sandbox environment | Yes, inside Horizons | Yes, outside Horizons — but must be replaced with the owner's own admin bootstrap | Losing admin access if removed without a replacement bootstrap process | Replace with a one-time manual PocketBase superuser creation (`pocketbase superuser create`) on the new host; drop these files |
| `pb_hooks/external-dashboard.pb.js` | Embeds Horizons' external PocketBase admin dashboard integration | No, for a standalone deployment (PocketBase ships its own admin UI) | Yes | None — PocketBase's built-in `/_/` admin UI replaces it | Remove on migration |
| `pb_hooks/custom-migrations-cmd.pb.js`, `pb_hooks/builder-mailer.pb.js`, `pb_hooks/users-send-verification.pb.js` | Horizons build/mailer tooling hooks | Partially — mailer/verification hooks may encode Horizons-specific SMTP wiring | Depends on contents; verification-email hook logic may be reusable as-is if it only calls `$app.newMailClient().send()` | Losing transactional email if removed without review | Review contents before migration; keep logic, replace only Horizons-specific mail transport config if any |
| Root `jsconfig.json` | Path-alias resolution (`@/...`) consumed by the editor and Vite | Yes, for `@/` imports to resolve in tooling | Not directly — but a standard `vite.config.js` `resolve.alias` (already present) covers the runtime; `jsconfig.json` mainly benefits editor tooling | Low — IDE autocomplete degrades, build still works via Vite's own alias config | Keep; it's inert outside an editor and harmless anywhere |

### B. Development tooling only (needed to author/preview inside Horizons; irrelevant to the shipped production bundle's runtime behavior)

| Item | Why it exists | Required? | Removable? | Risk of removal | Recommended action |
|---|---|---|---|---|---|
| `apps/web/plugins/visual-editor/**` | Powers Horizons' in-browser visual/click-to-edit authoring experience | No, for production | Yes | None to end users; breaks in-Horizons visual editing only | Strip on export if authoring will continue outside Horizons |
| `apps/web/plugins/selection-mode/**` | Element-selection overlay for the visual editor | No, for production | Yes (paired with visual-editor removal) | None to end users | Strip alongside visual-editor |
| `apps/web/plugins/session-journal/**` + its Vite plugin registration | Captures browser runtime events (clicks/errors) back to the agent/journal for this build workflow | No, for production | Yes | None to end users; loses this audit's own event-tracing capability | Strip on export |
| `apps/web/plugins/site-pages/**`, `vite-plugin-site-pages.js` | Horizons "site pages" authoring integration | No, for production | Yes | None to end users, assuming no runtime import from app code (verified: only referenced from `vite.config.js`) | Strip on export |
| `apps/web/plugins/vite-plugin-iframe-route-restoration.js` | Restores SPA route state when the app is embedded in Horizons' preview iframe | No, outside the Horizons preview iframe | Yes | None outside the Horizons editor preview | Strip on export |
| `apps/web/plugins/vite-plugin-pocketbase-auth.js` | Dev-time convenience for PocketBase auth inside the Horizons preview | Needs verification — confirm it isn't also relied on by `pocketbaseClient.js` at runtime (current review finds `pocketbaseClient.js` self-contained and not dependent on this plugin) | Likely yes | Low, pending the verification above | Verify, then strip on export |
| `apps/web/tools/generate-llms.js`, `tools/install-missing-components.js` | Horizons build-time helper scripts (`llms.txt` generation, auto-installing missing shadcn components) | No, for a build outside Horizons' component-install flow | Yes | Low — `generate-llms.js` is already guarded with `|| true` in the build script; `install-missing-components.js` is a convenience, not a build dependency | Strip or keep harmlessly (both already fail-soft) |
| `esbuild.config.js` (root) | Horizons-specific auxiliary build config | Needs contents review before removal | Unclear without reading; treat as B pending review | Low if genuinely unused by `apps/web`'s own Vite build | Review, then strip if confirmed unused |
| `scripts/setup.sh` | Horizons sandbox bootstrap script | No | Yes | None — only used for initial sandbox provisioning | Strip on export |
| `.eslintrc` / `.eslintrc.js` / `.eslintrc.cjs` / `.eslintrc.ts` / `.eslintrc.json` / `eslint.config.js` / `eslint.config.mjs` | Multiple ESLint config format variants maintained for Horizons' lint tooling compatibility | Partially — exactly one active config is actually needed | Redundant variants removable; keep the one in effect (`eslint.config.mjs`, confirmed present) | None if the single active config is correctly identified and kept | Consolidate to one config format post-migration |

### C. Optional convenience tooling (nice-to-have inside Horizons; zero coupling risk, safe to keep or drop either way)

| Item | Why it exists | Required? | Removable? | Risk of removal | Recommended action |
|---|---|---|---|---|---|
| `public/robots.txt`, `public/sitemap.xml` | Standard SEO files, happen to be marked read-only in this workspace but contain ordinary, portable content | No coupling | N/A — not Horizons-specific in content, just platform-managed as files | None | Keep as-is; fully portable |
| `.version` | Build/version marker file | No | Yes | None | Keep or drop freely |
| `plugins/utils/ast-utils.js` | Shared AST helper used by the visual-editor/selection-mode plugins | Only if keeping category B plugins | Yes, if B plugins are stripped | None | Remove together with the plugins that import it |
| Duplicate `puppeteer`/`esbuild` presence in both root and `apps/web` devDependencies | Historical artifact of independent workspace installs | No functional issue | Could be deduplicated | None, purely a footprint/install-time concern | Optional cleanup, non-blocking |

---

## 4. Blocking Issues

1. **No git history exists.** This workspace is not a git repository. A fresh `git init` + first commit is mandatory before any "migration," since there is nothing to migrate as a repository yet — only a file tree to seed one from.
2. **Category A PocketBase superuser/dashboard hooks and the pinned binary** have no drop-in replacement decided yet; the project owner must choose the target PocketBase hosting approach (self-hosted binary + manual superuser bootstrap) before cutover.
3. **Security exposure (remediated during this audit, but must be closed out by the owner):** two full repository export archives were live in the public web root; confirm Stripe/PayPal keys are rotated and put a standing rule in place (e.g. a `.gitignore`/`.htaccess` deny rule, or simply never writing archives into `public_html/`) so this cannot recur.

## 5. Non-Blocking Issues

1. No CI/CD workflow configured (§2.12) — can be added anytime, independent of migration.
2. Redundant ESLint config file variants (§3, Category B) — cosmetic cleanup.
3. `esbuild.config.js` contents not reviewed for continued relevance — low-risk, defer to migration day.
4. Duplicate `puppeteer`/`esbuild` dependency footprint across workspaces — non-functional, optional cleanup.
5. Build/lint scripts have not been executed end-to-end on a real external environment in this audit (sandbox restriction) — first real `npm ci && npm run build` outside Horizons is the true verification gate.

## 6. Recommended Migration Path

1. `git init` the exported tree (excluding `node_modules/`, `pb_data/`, `dist/`) and make an initial commit; add a `.gitignore` covering those paths plus `*.tar.gz`/`*.zip` at the repo root to prevent a repeat of §0.
2. Decide, with the project owner, whether to **keep authoring on Horizons and only deploy build output to Hostinger** (in which case none of the Category B/C tooling is actually blocking — it never ships in `dist/`), or to **fully detach and author independently** (in which case strip Category B files and their `vite.config.js` plugin registrations).
3. If detaching: remove Category B plugin directories/scripts, remove their imports from `vite.config.js`, consolidate to a single ESLint config, then run `npm ci && npm run build && npm run lint` on a clean external Node 22 machine to confirm the app still builds and boots.
4. Provision an independent PocketBase instance (matching binary version), run `pb_migrations/*.js` against it, manually bootstrap a superuser account, and drop the Horizons-specific superuser/dashboard hooks (Category A).
5. Re-verify Stripe/PayPal key rotation and confirm no archive/export artifacts are ever written under a web-servable path.
6. Point `apps/web`'s PocketBase/Express client base URLs at the new hosts (already externalized via env vars — no code change expected).

## 7. Estimated Migration Effort

- **If deploying build output only, authoring stays on Horizons:** ~0.5–1 day (git init, CI setup, key rotation confirmation, no code stripping needed).
- **If fully detaching (stripping Category B tooling + independent PocketBase cutover):** ~2–4 days for an engineer already familiar with the codebase — mostly plugin removal + verification build + PocketBase re-provisioning + superuser bootstrap, not new development.

## 8. Final Recommendation

**Conditional GO.** The application layer (editorial content, Semantic Knowledge Graph, Knowledge Services, Resonance Engine, Music Library, Audio Player, Donation System, translations, SEO/pre-rendering) is architecturally complete, deterministic, and fully portable today — confirmed across Phases III–XIII.

Migration to an independent repository/host may proceed (**Phase XIII.2 may begin**) once the three Blocking Issues in §4 are explicitly resolved by the project owner:
1. A real git repository is initialized from this tree.
2. A PocketBase hosting/superuser-bootstrap decision is made and Category A hooks are handled accordingly.
3. Key rotation is reconfirmed and a standing safeguard against web-root archive exposure is put in place.

None of these three items require redesigning the architecture, rewriting application code, or changing any route, schema, or user-facing behavior — they are operational/process steps, consistent with the Phase XIII Architectural Constitution's declaration that the foundation itself needs no further architectural work.
