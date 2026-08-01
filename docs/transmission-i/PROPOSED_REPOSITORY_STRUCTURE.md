# Proposed Repository Structure

*Transmission I — Canonical Repository Audit & Migration*

This document defines the recommended final structure for the Prismara GitHub repository. It preserves all existing content and functionality while organizing the repository for long-term navigability and collaborative evolution.

---

## Guiding Principles

1. **One place per purpose.** A contributor should be able to name what they are looking for and find exactly one obvious location for it.
2. **The root tells you where to start.** The root directory contains only the files a contributor needs in the first ten minutes: `README.md`, `FOUNDATION.md`, `CONTRIBUTING.md`, `LICENSE`, `CHANGELOG.md`, `CODEOWNERS`, config files.
3. **Deep material lives in subdirectories.** Philosophy, architecture detail, phase reports, operations — all organized under `docs/`.
4. **Application code is unchanged.** The `apps/` structure is frozen at Version 1 and does not require reorganization.
5. **Nothing disappears.** Documents are moved, not deleted. The permanent record of every phase is preserved.

---

## Root Directory (what stays at root)

The root should contain only files that have universal, immediate relevance:

```
/
  README.md                        Entry point for all contributors
  FOUNDATION.md                    Concise 15-min architectural overview (frozen v1.0)
  CONTRIBUTING.md                  How to contribute
  CODE_OF_CONDUCT.md               Community standards
  CODEOWNERS                       Ownership declarations
  CHANGELOG.md                     Chronological change record
  LICENSE                          Open-source license
  SECURITY.md                      Security policy and contact
  SUPPORT.md                       How to get help
  .gitignore                       (new — secrets-safe)
  .env.example                     (new — documents required variables)
  package.json                     Monorepo root
  package-lock.json
  vite.config.js                   (platform-managed, tracked as reference)
  .nvmrc
  .version
  jsconfig.json
  eslint.config.js                 (platform-managed)
  esbuild.config.js                (platform-managed)
  database-types.d.ts
```

Everything else moves to `docs/` or stays in `apps/`.

---

## docs/ — All Documentation

```
docs/
  architecture/
    ARCHITECTURE_OVERVIEW.md       Canonical architecture reference (frozen v1.0)
    REPOSITORY_STRUCTURE.md        How the repository is organized
    KNOWLEDGE_OBJECT_SCHEMA.md     Knowledge object data model
    KNOWLEDGE_RELATIONSHIPS.md     Relationship types and semantics
    SEMANTIC_PRINCIPLES.md         Knowledge representation rules
    RESONANCE_LAYER.md             Resonance engine architecture
    LIVING_KNOWLEDGE_IMPLEMENTATION.md

  philosophy/
    PRISMARA_MANIFESTO.md          The constitution (moved from vault/wiki/)
    CANON_OF_DELIBERATE_BOUNDARIES.md
    THE_LIVING_QUESTIONS.md
    THE_LIVING_CULTURE_OF_PRISMARA.md
    THE_AESTHETICS_OF_TRUTH.md
    EXPERIENCE_PHILOSOPHY.md       Canonical experience philosophy
    CANONICAL_KNOWLEDGE_MAP.md
    CANONICAL_VOCABULARY.md
    FOUNDATIONAL_DOCUMENTS.md
    CONCEPTUAL_RELATIONSHIPS.md
    GROWTH_ARCHITECTURE.md
    READING_PATHWAYS.md
    MAINTAINING_A_LIVING_CANON.md

  operations/
    OPERATIONS.md                  Day-to-day operation guide
    DEPLOYMENT.md                  Canonical deployment reference
    MAINTENANCE_SCHEDULE.md
    BACKUP_STRATEGY.md
    DISASTER_RECOVERY.md
    LONG_TERM_ARCHIVING.md
    PRODUCTION_READINESS.md
    PRODUCTION_LAUNCH_CHECKLIST.md
    DEPLOYMENT_CHECKLIST.md

  governance/
    ADMINISTRATION_MODEL.md        (moved from vault/wiki/)
    DECISION_PROCESS.md            (moved from vault/wiki/)
    EDITORIAL_PRINCIPLES.md        (moved from vault/wiki/)
    AI_MANIFESTO.md                (moved from vault/wiki/)
    AI_CONTRIBUTING.md             (moved from vault/wiki/)
    HUMAN_CONTRIBUTING.md          (moved from vault/wiki/)
    GOVERNANCE_INDEX.md            (moved from vault/wiki/)
    KNOWLEDGE_WORKFLOW.md
    COMMUNITY_CONTRIBUTION_FRAMEWORK.md
    COMMUNITY_LAUNCH_PLAN.md
    RELEASE_PROCESS.md
    CODE_OF_STEWARDSHIP.md

  knowledge/
    KNOWLEDGE_EXPERIENCES.md
    KNOWLEDGE_PATHS.md
    QUESTION_CENTERED_EXPLORATION.md
    WISDOM_ENGINE_VISION.md        (if present)
    WISDOM_PROTOTYPE_EXPERIENCES.md
    WISDOM_IMPLEMENTATION_ROADMAP.md (if present)
    KNOWLEDGE_GROWTH_METRICS.md

  phase-reports/
    PHASE_III_MIGRATION_REPORT.md
    PHASE_XIX_COMPLETION_REPORT.md
    PHASE_IV_CANONICAL_KNOWLEDGE_ARCHITECTURE.md
    LAUNCH_REPORT.md
    REPOSITORY_STABILIZATION_REPORT.md
    BUILD_VERIFICATION.md
    INDEPENDENCE_VERIFICATION.md
    STEWARDSHIP_VERIFICATION.md
    SECURITY_INCIDENT_VERIFICATION.md
    INDEPENDENCE_DECLARATION.md
    (all other phase-specific reports)

  transmission-i/                  (this audit — archived after completion)
    REPOSITORY_AUDIT_REPORT.md
    PROPOSED_REPOSITORY_STRUCTURE.md
    MIGRATION_STRATEGY.md
    GITHUB_ORGANIZATION.md
    DEPLOYMENT_INTEGRATION.md
    RISK_MITIGATION.md
    REPOSITORY_CONVENTIONS.md
    TRANSMISSION_I_CONCLUSION.md
```

---

## apps/ — Application Code (unchanged)

```
apps/
  web/
    src/
      components/     UI components
      content/        editorialContent.js (canonical editorial layer)
      contexts/       React context providers
      hooks/          Custom hooks
      lib/            Client libraries (pocketbaseClient, apiServerClient, etc.)
      pages/          Page components (43 total)
      services/       Knowledge services layer
      utils/          Utility functions
      App.jsx
      index.css
      main.jsx
    public/           Static assets
    scripts/          Build scripts (prerender, graph generation)
    index.html
    package.json
    tailwind.config.js
    postcss.config.js

  api/
    src/
      routes/         Express route handlers
      middleware/     Auth, error handling
      utils/          Server-side utilities
      adapters/       Third-party integrations
      constants/
      main.js
    package.json
    .env.example      (documents required variables without secrets)

  pocketbase/
    pb_migrations/    82 migration files (schema-as-code — version controlled)
    pb_hooks/         Server-side JS hooks (version controlled)
    package.json
    # pb_data/ — NOT version controlled (excluded by .gitignore)
```

---

## vault/ — Platform-Managed Internal Docs (unchanged)

```
vault/
  wiki/
    skills/           Platform skill documentation (read-only)
    (remaining governance docs migrate to docs/governance/)
```

After migration, `vault/wiki/` retains only the platform-owned `skills/` directory. All human-authored governance documents move to `docs/governance/`.

---

## .github/ — GitHub-specific Configuration (new)

```
.github/
  workflows/
    ci.yml            Lint + build on PR and push to main
  PULL_REQUEST_TEMPLATE.md
  ISSUE_TEMPLATE/
    bug_report.md
    feature_request.md
    content_proposal.md
```

---

## Documentation Hierarchy — Priority Order

When a contributor arrives, they should read in this order:

1. `README.md` — where to start
2. `FOUNDATION.md` — what Prismara is (15 min)
3. `CONTRIBUTING.md` — how to contribute
4. `docs/architecture/ARCHITECTURE_OVERVIEW.md` — the technical model
5. `docs/operations/DEPLOYMENT.md` — how to deploy
6. Domain-specific docs as needed

---

## Files to Consolidate (document redundancy reduction)

The following groups of overlapping documents should be consolidated to one authoritative file. The original files are archived under `docs/phase-reports/` as historical record.

| Topic | Canonical destination | Files to consolidate |
|---|---|---|
| Architecture | `docs/architecture/ARCHITECTURE_OVERVIEW.md` | `ARCHITECTURE.md`, `ARCHITECTURE_OVERVIEW.md`, `ARCHITECTURE_PRINCIPLES.md` (three → one) |
| Deployment | `docs/operations/DEPLOYMENT.md` | `DEPLOYMENT.md`, `DEPLOYMENT_WORKFLOW.md`, `DEPLOYMENT_CHECKLIST.md` (three → one) |
| Experience philosophy | `docs/philosophy/EXPERIENCE_PHILOSOPHY.md` | `EXPERIENCE_PHILOSOPHY.md`, `EXPERIENCE_PRINCIPLES.md`, `CORE_EXPERIENCE_PRINCIPLES.md`, `EXPERIENCE_CONSISTENCY_PRINCIPLES.md` (four → one) |
| Repository health | `docs/transmission-i/REPOSITORY_AUDIT_REPORT.md` | `REPOSITORY_AUDIT.md`, `REPOSITORY_HEALTH.md`, `REPOSITORY_READINESS_REPORT.md` (three → one) |
| GitHub/migration | `docs/operations/DEPLOYMENT.md` | `GITHUB_SETUP.md`, `DEPLOYMENT_WORKFLOW.md`, `MIGRATION_ROADMAP.md`, `RECOMMENDED_DECISION.md` (absorbed into canonical deployment doc) |

Consolidation is a "Soon" task, not an "Immediate" task. It requires editorial judgment, not just file movement. See `MIGRATION_STRATEGY.md` for timing.

---

## What Does Not Change

- `apps/web/src/` — no code movement
- `apps/api/src/` — no code movement
- `apps/pocketbase/pb_migrations/` — no migration changes
- `apps/pocketbase/pb_hooks/` — no hook changes
- `plugins/` — platform-owned, read-only
- The frozen Version 1 architecture described in `FOUNDATION.md`

The proposed structure is a **documentation reorganization**, not an architectural redesign.

---

*The purpose of this structure is to make Prismara as navigable at year ten as it is today — even for a contributor who has never seen it before.*
