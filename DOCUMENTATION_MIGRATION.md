# Documentation Migration

*Transmission II — Foundation Migration Phase 1*

---

## Summary

145 markdown files have been reorganized from a flat root directory into a structured `docs/` hierarchy. All documents are preserved and accessible. No content was modified or deleted.

---

## Hierarchy Established

### Root (8 files — canonical entry points only)
The root now contains only files needed in the first ten minutes:
README.md, FOUNDATION.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md,
CHANGELOG.md, SECURITY.md, SUPPORT.md, ROADMAP.md

### docs/architecture/ (12 documents)
Technical architecture, knowledge schema, relationship model, rendering map,
SEO blueprint, semantic principles, resonance layer architecture.

**Key documents:**
- ARCHITECTURE_OVERVIEW.md — canonical architecture reference
- KNOWLEDGE_OBJECT_SCHEMA.md — knowledge object data model
- PRISMARA_RENDERING_MAP.md — static pre-rendering strategy
- SEMANTIC_PRINCIPLES.md — knowledge representation rules

### docs/philosophy/ (50+ documents)
The complete canonical philosophy library produced across Phases XXII–XXVIII:
deliberate boundaries, living questions, living culture, aesthetics of truth,
living canon, exclusion principle, resonance principles.

**Key documents:**
- CANON_OF_DELIBERATE_BOUNDARIES.md — foundational boundary framework
- THE_LIVING_QUESTIONS.md — permanent open questions
- THE_LIVING_CULTURE_OF_PRISMARA.md — cultural vision
- THE_AESTHETICS_OF_TRUTH.md — beauty as epistemology
- CANONICAL_KNOWLEDGE_MAP.md — canon architecture

### docs/operations/ (11 documents)
All operational guidance: deployment procedure, backup strategy, disaster
recovery, maintenance schedule, production readiness, long-term archiving.

**Key document:** DEPLOYMENT.md — canonical deployment reference

### docs/governance/ (22 documents)
Contributing guides (human and AI), editorial principles, stewardship model,
manifesto, community launch, decision process, knowledge workflow.

**Key documents:**
- PRISMARA_MANIFESTO.md — the platform's constitution
- AI_CONTRIBUTING.md / HUMAN_CONTRIBUTING.md — contribution guides
- EDITORIAL_PRINCIPLES.md — editorial standards
- GOVERNANCE_INDEX.md — governance overview

### docs/knowledge/ (8 documents)
Knowledge experiences, paths, wisdom engine vision, implementation roadmap,
growth metrics.

### docs/phase-reports/ (25+ documents)
Historical phase completion reports (III, IV, XIX), verification documents,
repository health assessments, and Phase XX planning documents — all
preserved as historical record.

### docs/transmission-i/ (8 documents)
All Transmission I deliverables:
REPOSITORY_AUDIT_REPORT.md, PROPOSED_REPOSITORY_STRUCTURE.md,
MIGRATION_STRATEGY.md, GITHUB_ORGANIZATION.md, DEPLOYMENT_INTEGRATION.md,
RISK_MITIGATION.md, REPOSITORY_CONVENTIONS.md, TRANSMISSION_I_CONCLUSION.md

---

## Duplicates Addressed

The following overlapping document groups were moved to `docs/` without consolidation.
Consolidation requires editorial judgment and is a Phase 2 (Soon) task.

| Topic | Documents moved together | Status |
|---|---|---|
| Architecture | ARCHITECTURE.md + ARCHITECTURE_OVERVIEW.md | Moved to docs/architecture/ — consolidation deferred |
| Deployment | DEPLOYMENT.md + DEPLOYMENT_WORKFLOW.md + DEPLOYMENT_CHECKLIST.md | Moved to docs/operations/ — consolidation deferred |
| Experience philosophy | EXPERIENCE_PHILOSOPHY.md + EXPERIENCE_PRINCIPLES.md + CORE_EXPERIENCE_PRINCIPLES.md + EXPERIENCE_CONSISTENCY_PRINCIPLES.md | Moved to docs/phase-reports/ / docs/philosophy/ — consolidation deferred |

---

## vault/wiki/ Migration

Human-authored governance and architecture documents were moved from `vault/wiki/` to their canonical destinations:

- `vault/wiki/ADMINISTRATION_MODEL.md` → `docs/governance/`
- `vault/wiki/AI_CONTRIBUTING.md` → `docs/governance/`
- `vault/wiki/AI_MANIFESTO.md` → `docs/governance/`
- `vault/wiki/DECISION_PROCESS.md` → `docs/governance/`
- `vault/wiki/EDITORIAL_PRINCIPLES.md` → `docs/governance/`
- `vault/wiki/GOVERNANCE_INDEX.md` → `docs/governance/`
- `vault/wiki/HUMAN_CONTRIBUTING.md` → `docs/governance/`
- `vault/wiki/PRISMARA_MANIFESTO.md` → `docs/governance/`
- `vault/wiki/ARCHITECTURE_PRINCIPLES.md` → `docs/governance/`
- `vault/wiki/PRISMARA_AI_SEO_BLUEPRINT.md` → `docs/architecture/`
- `vault/wiki/PRISMARA_RENDERING_MAP.md` → `docs/architecture/`
- `vault/wiki/SEMANTIC_PRINCIPLES.md` → `docs/architecture/`
- `vault/wiki/STATIC_PRERENDER_FEASIBILITY.md` → `docs/architecture/`
- Phase documents → `docs/phase-reports/`

The `vault/wiki/skills/` directory (platform-owned, read-only) was not touched.

---

## All Docs Accessible

Every document moved in this migration is accessible under `docs/`. Nothing was deleted. All canonical philosophy, architecture, governance, operations, knowledge, and phase history is preserved and discoverable through the new hierarchy.
