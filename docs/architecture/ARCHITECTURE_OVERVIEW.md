# Prismara Architecture Overview

**Architecture Version: 1.0 (Frozen — Phase XV)**

This document is the single-page map of how Prismara fits together. It supersedes no prior
architecture document — it summarizes and cross-references `REPOSITORY_STRUCTURE.md`,
`ARCHITECTURE.md`, and the Phase II–XII architecture reports in `vault/wiki/`.

## Layers, Top to Bottom

```
Editorial Content  →  Semantic Knowledge Graph  →  Knowledge Services  →  Knowledge Experiences  →  Presentation
        ↑                                                                                                 ↓
        └──────────────────────────── Resonance Engine (interpretive, optional) ───────────────────────┘

Persistence (PocketBase)  ←→  API Layer (Express)  ←→  Presentation (React)
```

Data flows strictly downward through the knowledge stack: Editorial Content → Graph → Services →
Experiences → UI. No layer writes back up. This invariant is part of the frozen architecture.

| Layer | Location | Responsibility |
|---|---|---|
| Canonical Editorial Layer | `apps/web/src/content/editorialContent.js`, `editorialSchema.js` | Single source of editorial truth |
| Operational Data Layer | PocketBase collections | User-generated / transactional data, joined to content by plain id |
| Semantic Knowledge Graph | `apps/web/src/knowledge/graphBuilder.js`, `scripts/generate-graph.mjs` | Deterministic, build-time graph derived from editorial content |
| Knowledge Services Layer | `apps/web/src/knowledge/services/*` | Stateless consumers of the graph |
| Resonance Engine | `apps/web/src/resonance/*`, `resonances` collection | Human-curated interpretive links, AI-assist gated behind review |
| Knowledge Experiences | `apps/web/src/components/knowledge/*`, `GraphExplorerPage.jsx` | User-facing discovery UI |
| Presentation Layer | `apps/web/src/pages/*`, `apps/web/src/components/*` | Routes, layout, SEO, audio player, donations |
| API Layer | `apps/api/src/*` | Third-party integrations (Stripe, webhooks) |
| Persistence Layer | `apps/pocketbase/*` | PocketBase binary, migrations, hooks |

## Version 1.0 Freeze

As of Phase XV, the following are declared **frozen** and stable:

- The layer model and data-flow direction above.
- The repository structure (`REPOSITORY_STRUCTURE.md`).
- The governance hierarchy (`vault/wiki/GOVERNANCE_INDEX.md`, `PRISMARA_MANIFESTO.md`).
- The Semantic Principles (`vault/wiki/SEMANTIC_PRINCIPLES.md`).
- The Editorial Principles (`vault/wiki/EDITORIAL_PRINCIPLES.md`).
- The deployment strategy (`DEPLOYMENT_CHECKLIST.md`, `MIGRATION_GUIDE.md`).

Freezing means these are the assumed baseline for all future work; they are not rewritten or
restructured casually. They can still evolve — but only through the ADR process below.

## Changing the Architecture: ADRs Required

Any change to a frozen item — adding a new layer, changing the data-flow direction, altering the
governance hierarchy, or changing a semantic/editorial principle — requires an **Architecture
Decision Record (ADR)** before implementation.

An ADR is a short Markdown file under `vault/wiki/adr/NNNN-title.md` recording:

1. **Context** — what problem or need prompted the proposal.
2. **Decision** — what is being changed and why this option was chosen.
3. **Consequences** — what becomes easier or harder, what is deprecated.
4. **Status** — Proposed / Accepted / Superseded, and by whom (human approval required for
   Accepted).

Non-architectural changes (new pages, new content, new PocketBase collections that fit the
existing Operational Data Layer, bug fixes, styling) do **not** need an ADR — they are ordinary
contributions per `FIRST_CONTRIBUTION.md`.

## Phase XVII — Knowledge Layer Emphasis

Phase XVII ("Living Knowledge Engine") does not add a layer or change the data-flow direction
above — it is a modeling and documentation convention layered *within* the existing Semantic
Knowledge Graph, Knowledge Services, Resonance Engine, and Knowledge Experiences rows of the table
above. It does not require an ADR because it changes no frozen item; it clarifies how those
existing layers are used going forward:

- **Editorial Content / Operational Data**: every entity, canonical or community-submitted, is
  now modeled as a **Knowledge Object** under one common schema with type-specific extensions
  (`KNOWLEDGE_OBJECT_SCHEMA.md`) — a naming convention, not a new storage engine.
- **Semantic Knowledge Graph**: relationship types are documented against nine plain-language
  categories named in Phase XVII (`KNOWLEDGE_RELATIONSHIPS.md`), adding exactly one new
  interpretive Resonance type (`FUTURE_RESEARCH`) and no new deterministic graph relationship type.
- **Resonance Engine**: remains the sole landing place for interpretive, human-reviewed,
  AI-assisted connections, now explicitly serving both AI-proposed and community-proposed
  contributions under one `pending-review` checkpoint (`AI_KNOWLEDGE_DISCOVERY.md`,
  `COMMUNITY_CONTRIBUTION_FRAMEWORK.md`).
- **Knowledge Experiences**: reframed around six exploratory verbs — Explore, Discover, Listen,
  Reflect, Connect, Contribute — mapped onto existing routes and components
  (`KNOWLEDGE_EXPERIENCES.md`), rather than a new information architecture.
- **Presentation Layer**: unaffected structurally; a future "Contribute" entry point is additive
  UI within existing pages, per `LIVING_KNOWLEDGE_IMPLEMENTATION.md`.

See `KNOWLEDGE_OBJECT_SCHEMA.md`, `KNOWLEDGE_RELATIONSHIPS.md`, `KNOWLEDGE_EXPERIENCES.md`,
`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`, `AI_KNOWLEDGE_DISCOVERY.md`,
`LIVING_KNOWLEDGE_IMPLEMENTATION.md`, and `KNOWLEDGE_GROWTH_METRICS.md` for the full detail. All
seven documents are additive references; none alters the layer table or freeze declared above.

## Phase XVIII — Wisdom Layer

Phase XVIII ("The Wisdom Engine") evolves Prismara's vision statement (see
`vault/wiki/PRISMARA_MANIFESTO.md` §0) to name a third stage — wisdom cultivation — beyond
knowledge preservation and relationship-revealing. Like Phase XVII, it adds **no new layer** to
the table above and requires **no ADR**; it is a modeling and documentation convention layered
within existing rows:

- **Semantic Knowledge Graph / Resonance Engine**: the **Resonance Layer**
  (`RESONANCE_LAYER.md`) is an aggregation and pattern-surfacing view over these two existing
  mechanisms — no new relationship type, no new persistence engine, and canonical knowledge is
  never automatically altered by it.
- **Knowledge Object model**: **Knowledge Path** (`KNOWLEDGE_PATHS.md`) is the Phase XVIII name
  and full specification of the `Journey` type already defined in `KNOWLEDGE_OBJECT_SCHEMA.md`
  (Phase XVII) — not a 13th object type.
- **Knowledge Experiences**: **Question-Centered Exploration**
  (`QUESTION_CENTERED_EXPLORATION.md`) reframes the entry point to the existing six experience
  verbs (Explore, Discover, Listen, Reflect, Connect, Contribute) around a question-first prompt,
  additive to existing section navigation.
- **AI Collaboration boundary**: **AI as a Guide** (`AI_AS_GUIDE.md`) narrows AI's operational
  role within the boundaries already set by `AI_COLLABORATION_PROTOCOL.md` — AI is reframed away
  from answer-generation toward revealing relationships, alternative viewpoints, contradictions,
  and unexplored paths, with every output still terminating at the same human `pending-review`
  checkpoint.
- **Knowledge Growth Metrics**: **Wisdom Metrics** (`WISDOM_METRICS.md`) extends
  `KNOWLEDGE_GROWTH_METRICS.md` with exploration-depth and diversity-of-perspective metrics,
  explicitly excluding engagement/popularity signals and requiring privacy-preserving, aggregated
  analytics only.

See `WISDOM_ENGINE_VISION.md`, `KNOWLEDGE_PATHS.md`, `QUESTION_CENTERED_EXPLORATION.md`,
`RESONANCE_LAYER.md`, `AI_AS_GUIDE.md`, `WISDOM_METRICS.md`, `WISDOM_PROTOTYPE_EXPERIENCES.md`,
`WISDOM_IMPLEMENTATION_ROADMAP.md`, and `WISDOM_ENGINE_VERIFICATION.md` for full detail. All nine
documents are additive references; none alters the layer table or freeze declared above.

## What Is Explicitly Not Frozen

- Editorial content itself (subject to `EDITORIAL_PRINCIPLES.md`, not architecture).
- New pages, components, and features built *within* the existing layers.
- New PocketBase collections that fit the Operational Data Layer's existing shape.
- Dependency versions, performance optimizations, and non-structural refactors.

## Further Reading

- `REPOSITORY_STRUCTURE.md` — full file map.
- `vault/wiki/ARCHITECTURE_DECISIONS.md` — historical rationale for existing decisions.
- `PRODUCTION_READINESS.md`, `DEPLOYMENT_CHECKLIST.md` — operational posture.
- `AI_WORKFLOW.md` — how AI contributors work within this architecture.
