# Repository Audit Report

*Transmission I — Canonical Repository Audit & Migration*

**Audit Date:** 2026-08-01
**Auditor:** Transmission I analysis
**Scope:** Complete repository audit of the Prismara project as it exists in the Hostinger Horizons sandbox

---

## 1. Current State Summary

The Prismara project is a mature, philosophically sophisticated platform living entirely inside a Hostinger Horizons-managed sandbox at:

```
/home/u845694530/websites/W0zIkWdGF/public_html/
```

It has **no external version control**. Every change has been made directly in the sandbox. The project has passed through at least 28 documented phases of development, has a frozen Version 1 architectural foundation (Phase XIX), and has accumulated a rich canonical philosophy library alongside a functioning React/PocketBase/Express application.

---

## 2. Directory Structure

### Current top-level layout

```
public_html/
  apps/
    web/          React + Vite frontend (port 3000)
    api/          Express API (port 3001)
    pocketbase/   PocketBase + pb_migrations/ + pb_hooks/ (port 8090)
  vault/
    wiki/         Governance docs, skills, session journals
  plugins/        Platform-owned (read-only)
  public/         Static assets served by Vite
  *.md            137 root-level markdown files
  package.json    Monorepo root (npm workspaces)
  CODEOWNERS
  LICENSE
  README.md
```

### apps/web/src layout

```
apps/web/src/
  components/     ~40+ UI components
  contexts/       Auth, Audio, Language, Donation providers
  content/        editorialContent.js — canonical editorial layer
  hooks/          useCart, useEcommerce, etc.
  lib/            pocketbaseClient, apiServerClient, etc.
  pages/          43 page components
  services/       Knowledge services layer
  utils/          Utility functions
  App.jsx
  index.css
  main.jsx
```

### apps/pocketbase layout

```
apps/pocketbase/
  pb_migrations/  82 migration files (schema-as-code)
  pb_hooks/       7 server-side JS hook files
  package.json
```

### apps/api layout

```
apps/api/src/
  routes/         Express route handlers
  middleware/     Auth, error handling
  utils/          Server-side utilities
  adapters/       Third-party integrations
  constants/
  main.js
```

### vault/wiki layout

```
vault/wiki/
  ~20 governance/architecture markdown files
  skills/         Platform skill documentation (read-only)
```

---

## 3. Strengths

### 3.1 Architectural maturity
The monorepo shape is sound. npm workspaces are correctly structured. The `apps/web`, `apps/api`, and `apps/pocketbase` separation reflects a clean concern boundary. No circular dependencies between layers.

### 3.2 Schema-as-code discipline
82 PocketBase migration files represent years of accumulated schema decisions made exclusively via file-based migrations — never via live API calls. This is exactly the discipline that makes a codebase portable and auditable. This is a significant strength that must be preserved.

### 3.3 Canonical editorial layer
`apps/web/src/content/editorialContent.js` is the single source of truth for editorial content. All downstream artifacts (pre-rendering, graph generation, knowledge services) derive from it deterministically. This is a textbook implementation of the "one source of truth" principle.

### 3.4 Frozen architecture (Version 1.0)
Phase XIX declared a foundation freeze. The architecture is stable, documented in `FOUNDATION.md`, and carries a clear governance principle: ADR required for frozen changes. This gives future contributors a stable contract.

### 3.5 Rich governance documentation
`FOUNDATION.md`, `ARCHITECTURE_OVERVIEW.md`, `REPOSITORY_STRUCTURE.md`, `PRISMARA_MANIFESTO.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`, `CODEOWNERS`, `LICENSE` — these all exist and are substantive. A new contributor has a genuine onboarding path.

### 3.6 Build-time pre-rendering
A `postbuild` static pre-rendering pipeline generates crawlable HTML for 11 editorial routes in 5 language variants. This is significant technical infrastructure for SEO and AI discoverability.

### 3.7 Semantic knowledge graph
A deterministic build-time graph generator produces `graph.json`, `graph.ndjson`, `graph.csv`, and `graph.jsonld`. This is a meaningful architectural achievement.

### 3.8 Knowledge services layer
10 stateless, deterministic services (Entity Resolver, Relationship Resolver, Navigation, Citation, Timeline, Taxonomy, Localization, Export, Validation, Search Foundation) callable from any layer. Clean separation.

---

## 4. Weaknesses

### 4.1 No version control
**Critical.** The entire project exists only in the Hostinger Horizons sandbox filesystem. There is no git history, no external backup, no diff trail, no rollback capability beyond Horizons' internal mechanisms. Every change made since Phase I exists only in this one location.

### 4.2 Root documentation explosion — 137 markdown files
The root directory contains 137 markdown files with no subdirectory organization. This is the most significant structural weakness. Files from completely different layers and purposes coexist as a flat list:
- Operational docs (`DEPLOYMENT.md`, `OPERATIONS.md`, `MAINTENANCE_SCHEDULE.md`)
- Canonical philosophy (`THE_LIVING_QUESTIONS.md`, `EXPERIENCE_PHILOSOPHY.md`, 30+ others)
- Phase reports (`PHASE_III_MIGRATION_REPORT.md`, `PHASE_XIX_COMPLETION_REPORT.md`, etc.)
- Planning documents (`MIGRATION_ROADMAP.md`, `GITHUB_SETUP.md`, etc.)
- Architecture docs (`ARCHITECTURE_OVERVIEW.md`, `ARCHITECTURE.md`, `ARCHITECTURE_PRINCIPLES.md` — three files with overlapping scope)
- Security docs (`SECURITY.md`, `SECURITY_INCIDENT_VERIFICATION.md`)

A contributor cannot determine priority or relevance from the filename alone. The first impression of the repository is overwhelming complexity.

### 4.3 Duplicate and overlapping documentation
Multiple documents cover substantially the same territory:
- `ARCHITECTURE.md` + `ARCHITECTURE_OVERVIEW.md` + `ARCHITECTURE_PRINCIPLES.md` (three architecture documents)
- `DEPLOYMENT.md` + `DEPLOYMENT_WORKFLOW.md` + `DEPLOYMENT_CHECKLIST.md` + `DEPLOYMENT_INTEGRATION.md` (four deployment documents)
- `EXPERIENCE_PHILOSOPHY.md` + `EXPERIENCE_PRINCIPLES.md` + `EXPERIENCE_CONSISTENCY_PRINCIPLES.md` + `CORE_EXPERIENCE_PRINCIPLES.md` + `EXPERIENCE_DESIGN_RECOMMENDATIONS.md` + `DESIGN_RECOMMENDATIONS.md` (six experience documents)
- `MIGRATION_ROADMAP.md` + `MIGRATION_GUIDE.md` + `MIGRATION_STRATEGY.md` (three migration documents)
- `REPOSITORY_AUDIT.md` + `REPOSITORY_HEALTH.md` + `REPOSITORY_READINESS_REPORT.md` + `REPOSITORY_STABILIZATION_REPORT.md` (four repository assessment documents)

This redundancy will confuse future contributors and AI systems trying to determine the canonical source for any given topic.

### 4.4 Phase reports accumulating at root
Documents like `PHASE_III_MIGRATION_REPORT.md`, `PHASE_XIX_COMPLETION_REPORT.md`, and `LAUNCH_REPORT.md` are historical records, not reference documents. Mixing them with reference documentation at the root level degrades signal-to-noise.

### 4.5 No `.gitignore` or `.env.example`
No `.gitignore` exists, which means a naive `git init && git add .` would commit `pb_data/` (database files), `node_modules/`, `.env` secrets, and build artifacts. This is a critical risk that must be addressed before any version control is initialized.

### 4.6 No CI definition
`npm run lint` and `npm run build` work, but nothing runs them automatically. There is no safety net preventing a broken commit from reaching production.

### 4.7 43 page components — some may be stale
With 43 page components across an app that has passed through 28 phases, some pages may have been created and never connected to navigation, or may represent superseded designs. This requires review.

### 4.8 `vault/wiki/` split from root docs is incomplete
Some governance documents live in `vault/wiki/` (e.g., `PRISMARA_MANIFESTO.md`, `AI_MANIFESTO.md`) while equivalent-weight governance documents live at the root (e.g., `FOUNDATION.md`, `CANON_OF_DELIBERATE_BOUNDARIES.md`). The boundary is unclear.

### 4.9 `apps/pocketbase/pb_data/` is environment-local data
The database is runtime-local to the Hostinger sandbox. It is not version-controlled (correctly), but there is no documented backup procedure verifiable from the repository itself.

---

## 5. Opportunities

### 5.1 Document reorganization into a hierarchy
Moving documents into subdirectories (`docs/philosophy/`, `docs/operations/`, `docs/architecture/`, `docs/phase-reports/`) would dramatically improve navigability without changing any content.

### 5.2 Single authoritative document per topic
The duplicate documents represent an opportunity: consolidate the best material into one authoritative document per domain, then archive the superseded versions. This strengthens the "one source of truth" principle that Prismara is built on.

### 5.3 GitHub as external backup and audit trail
Introducing version control immediately solves the no-backup risk, creates a permanent audit trail, and enables collaboration without requiring any code changes.

### 5.4 A README that navigates the repository
The current `README.md` is substantive but written as a product introduction. A brief contributor-oriented section pointing to `FOUNDATION.md`, the docs hierarchy, and the contribution workflow would lower onboarding friction significantly.

### 5.5 A `.gitignore` that is safe by default
One properly crafted `.gitignore` eliminates the risk of accidental secret or database commits permanently.

---

## 6. Risks

### 6.1 Single point of failure
The entire project existing in one sandbox with no external copy is an existential risk. A sandbox reset, accidental deletion, or provider incident could destroy all history.

### 6.2 Secrets proximity
`apps/api/.env` contains production credentials (Stripe keys, etc.) in the same filesystem as all other files. Without a `.gitignore`, a careless git initialization would commit them.

### 6.3 Documentation debt growing without a hierarchy
At 137 root markdown files, each new phase adds more documents to an already unnavigable flat structure. Without intervention, this compounds: each new contributor or AI session must parse hundreds of files to understand context.

### 6.4 pb_data/ loss
`apps/pocketbase/pb_data/` contains the live database. It is not version-controlled (correct), but if the sandbox resets without a recent backup, all operational data (user accounts, newsletter subscribers, purchase records, play events) would be lost.

---

## 7. Current vs. Ideal State

| Dimension | Current State | Ideal State |
|---|---|---|
| Version control | None | GitHub monorepo, main branch protected |
| Root docs | 137 files flat | Organized into `docs/` subdirectory hierarchy |
| Duplicate docs | ~20 overlapping pairs | One authoritative file per topic |
| Phase reports | At root | Archived under `docs/phase-reports/` |
| `.gitignore` | Missing | Present, secrets-safe, before first commit |
| CI | None | Lint + build on every PR |
| Deployment | Manual, sandbox-only | GitHub → Hostinger manual sync with documented procedure |
| Contributor onboarding | ~15 min (good) | ~10 min (better, with hierarchy) |
| Backup | Sandbox only | GitHub as permanent external record |
| Secret management | `.env` file (correct) | `.env` + `.gitignore` + `.env.example` (complete) |

---

## 8. Summary Finding

Prismara has **exceptional architectural and philosophical depth** and a **well-disciplined application codebase**. Its primary structural weakness is not the code — it is the documentation layer, which has grown into a flat, partially redundant 137-file collection without hierarchy, and the absence of any version control that would provide the durability that Prismara's philosophy explicitly values.

The migration path is clear, low-risk, and requires **zero application code changes**. The foundation is already solid enough to build on. The main work is organizational: introduce version control, create a document hierarchy, eliminate the most obvious redundancies, and establish the lightweight conventions that allow collaborative evolution.

---

*This audit is the first deliverable of Transmission I.*
