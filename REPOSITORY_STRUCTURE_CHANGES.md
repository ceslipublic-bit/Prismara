# Repository Structure Changes

*Transmission II — Foundation Migration Phase 1*

---

## New Directory Structure

```
public_html/
  README.md                        Entry point (retained)
  FOUNDATION.md                    Frozen v1.0 overview (retained)
  CONTRIBUTING.md                  Contribution guide (retained)
  CODE_OF_CONDUCT.md               Community standards (retained)
  CHANGELOG.md                     Version history (retained)
  SECURITY.md                      Security policy (retained)
  SUPPORT.md                       How to get help (retained)
  ROADMAP.md                       Development roadmap (retained)
  .gitignore                       NEW — secrets-safe exclusions
  .github/
    workflows/
      ci.yml                       NEW — lint + build CI
    PULL_REQUEST_TEMPLATE.md       NEW
    ISSUE_TEMPLATE/
      bug_report.md                NEW
      content_proposal.md          NEW
  docs/
    architecture/                  Technical architecture (7 documents)
    philosophy/                    Canonical philosophy library (50+ documents)
    operations/                    Ops, deployment, maintenance (11 documents)
    governance/                    Contributing, stewardship, editorial (13 documents)
    knowledge/                     Knowledge experiences, wisdom engine (8 documents)
    phase-reports/                 Historical reports and verifications (25+ documents)
    transmission-i/                Transmission I deliverables (8 documents)
  apps/                            UNCHANGED
  vault/wiki/skills/               UNCHANGED (platform-owned, read-only)
  pb_migrations/                   UNCHANGED
  pb_hooks/                        UNCHANGED
  plugins/                         UNCHANGED
  public/                          UNCHANGED
```

---

## File Movements

### docs/architecture/ (moved from root)
- ARCHITECTURE.md
- ARCHITECTURE_OVERVIEW.md
- KNOWLEDGE_OBJECT_SCHEMA.md
- KNOWLEDGE_RELATIONSHIPS.md
- RESONANCE_LAYER.md
- LIVING_KNOWLEDGE_IMPLEMENTATION.md
- REPOSITORY_STRUCTURE.md

### docs/architecture/ (moved from vault/wiki/)
- ARCHITECTURE_PRINCIPLES.md
- PRISMARA_AI_SEO_BLUEPRINT.md
- PRISMARA_RENDERING_MAP.md
- SEMANTIC_PRINCIPLES.md
- STATIC_PRERENDER_FEASIBILITY.md

### docs/philosophy/ (moved from root — 50+ documents)
All Phase XXII–XXVIII canonical philosophy documents including:
- CANON_OF_DELIBERATE_BOUNDARIES.md, THE_LIVING_QUESTIONS.md
- THE_LIVING_CULTURE_OF_PRISMARA.md, THE_AESTHETICS_OF_TRUTH.md
- EXPERIENCE_PHILOSOPHY.md, CANONICAL_KNOWLEDGE_MAP.md
- CANONICAL_VOCABULARY.md, MAINTAINING_A_LIVING_CANON.md
- (and 40+ additional philosophy documents)

### docs/operations/ (moved from root)
- BACKUP_STRATEGY.md, DEPLOYMENT.md, DEPLOYMENT_CHECKLIST.md
- DEPLOYMENT_WORKFLOW.md, DISASTER_RECOVERY.md, LONG_TERM_ARCHIVING.md
- MAINTENANCE_SCHEDULE.md, OPERATIONS.md, PRODUCTION_LAUNCH_CHECKLIST.md
- PRODUCTION_READINESS.md, DEVELOPMENT_WORKFLOW.md

### docs/governance/ (moved from root and vault/wiki/)
From root: AI_AS_GUIDE.md, AI_COLLABORATION_PROTOCOL.md, AI_WORKFLOW.md,
CODE_OF_STEWARDSHIP.md, COMMUNITY_CONTRIBUTION_FRAMEWORK.md,
COMMUNITY_LAUNCH_PLAN.md, FIRST_CONTRIBUTION.md, GUIDANCE_FOR_AI_STEWARDS.md,
GUIDANCE_FOR_HUMAN_STEWARDS.md, KNOWLEDGE_WORKFLOW.md, RELEASE_PROCESS.md,
VERSIONING.md, WELCOME.md

From vault/wiki/: ADMINISTRATION_MODEL.md, AI_CONTRIBUTING.md, AI_MANIFESTO.md,
DECISION_PROCESS.md, EDITORIAL_PRINCIPLES.md, GOVERNANCE_INDEX.md,
HUMAN_CONTRIBUTING.md, PRISMARA_MANIFESTO.md, ARCHITECTURE_PRINCIPLES.md

### docs/knowledge/ (moved from root)
- AI_KNOWLEDGE_DISCOVERY.md, KNOWLEDGE_EXPERIENCES.md
- KNOWLEDGE_GROWTH_METRICS.md, KNOWLEDGE_PATHS.md
- WISDOM_ENGINE_VISION.md, WISDOM_IMPLEMENTATION_ROADMAP.md
- WISDOM_METRICS.md, WISDOM_PROTOTYPE_EXPERIENCES.md

### docs/phase-reports/ (moved from root and vault/wiki/)
All phase completion reports, verification documents, and historical assessments.
25+ documents archived here including Phase III, IV, XIX reports and all
repository health/audit assessments.

### docs/transmission-i/ (moved from root)
All 8 Transmission I deliverables:
- REPOSITORY_AUDIT_REPORT.md, PROPOSED_REPOSITORY_STRUCTURE.md
- MIGRATION_STRATEGY.md, GITHUB_ORGANIZATION.md
- DEPLOYMENT_INTEGRATION.md, RISK_MITIGATION.md
- REPOSITORY_CONVENTIONS.md, TRANSMISSION_I_CONCLUSION.md

---

## New Files Created

| File | Purpose |
|---|---|
| `.gitignore` | Secrets-safe git exclusions |
| `.github/workflows/ci.yml` | CI pipeline (lint + build) |
| `.github/PULL_REQUEST_TEMPLATE.md` | Standardized PR checklist |
| `.github/ISSUE_TEMPLATE/bug_report.md` | Bug report template |
| `.github/ISSUE_TEMPLATE/content_proposal.md` | Content proposal template |
| `apps/web/.env.example` | Frontend environment variable documentation |
| `TRANSMISSION_II_IMPLEMENTATION_LOG.md` | This transmission's implementation log |
| `REPOSITORY_STRUCTURE_CHANGES.md` | This document |
| `GIT_INFRASTRUCTURE_SETUP.md` | Git infrastructure documentation |
| `DOCUMENTATION_MIGRATION.md` | Documentation migration record |
| `VERIFICATION_REPORT.md` | Verification results |
| `MIGRATION_STATUS_UPDATE.md` | Phase 1 completion status |

---

## Deletions and Archives

No documents were deleted. All documents were moved (archived) to appropriate locations within `docs/`. The git history (once initialized) would show all moves via `git mv`.

The `app.tar.gz` sandbox export file at root is not a source document and can be removed at any time; it is excluded by `.gitignore`.
