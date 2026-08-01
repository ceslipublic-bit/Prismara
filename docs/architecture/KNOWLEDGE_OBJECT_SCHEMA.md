# PRISMARA — Knowledge Object Schema

**Phase XVII — Living Knowledge Engine.** Documentation-only. No architectural redesign; this
schema is a naming and modeling convention layered on top of the existing frozen architecture
(`ARCHITECTURE_OVERVIEW.md`), the Canonical Editorial Layer, and the Operational Data Layer. It
does not introduce a new persistence engine, a new framework, or a new data flow direction.

## Purpose

Phase XVII asks that "every meaningful entity" in Prismara be treated as a canonical **Knowledge
Object** — a common conceptual shape that Philosophy facets, Music tracks, Resonance links,
People, Projects, and future entity types all share, so the Semantic Knowledge Graph, Knowledge
Services Layer, and Knowledge Experiences can treat them uniformly. This document defines that
shape. It is a **modeling contract**, not a schema migration: existing `editorialContent.js`
entries and PocketBase collections already satisfy it structurally; this document makes the
convention explicit for future content and future object types.

## Where a Knowledge Object Lives

Per `ARCHITECTURE_OVERVIEW.md`, ownership does not change:

| Object origin | Storage | Examples |
|---|---|---|
| Canonical / editorial | `apps/web/src/content/editorialContent.js` (file-based, version-controlled, immutable at the level of established truth) | Philosophy facets, Essays, Concepts, Questions, Symbols |
| Operational / user-generated | PocketBase collections | Community-submitted questions, resonances, discussion contributions |
| Hybrid | Editorial record + PocketBase engagement/interpretation records joined by canonical id | Music tracks (`unified_music_library`) + play events; Philosophy facets + Resonance threads |

A Knowledge Object is a **logical** model. It may be materialized as a plain object literal in
`editorialContent.js`, a PocketBase record, or (per §"Derived Fields" below) a node computed at
build time by `graphBuilder.js` — never a new storage engine.

## Common Canonical Schema

Every Knowledge Object, regardless of type, carries these core fields:

| Field | Type | Description |
|---|---|---|
| `id` | string (stable, URL-safe slug) | Durable identifier; never reused or renumbered (`SEMANTIC_PRINCIPLES.md` §4) |
| `type` | enum, one of the 11 Supported Object Types | Determines which type-specific extension fields apply |
| `title` | string (localizable) | Canonical display name |
| `summary` | string (localizable) | One–two sentence synopsis, used in cards, previews, JSON-LD `description` |
| `body` | string / rich text (localizable) | Full canonical content, where applicable |
| `canonicalUri` | string | Stable, dereferenceable identifier used across graph exports and JSON-LD `@id` (`SEMANTIC_PRINCIPLES.md` §4, §8) |
| `createdAt` / `updatedAt` | ISO 8601 timestamp | Provenance, not display copy |
| `authorship` | object `{ authorType: 'human' \| 'ai-drafted-human-reviewed', attribution }` | Every object states who is accountable, per `EDITORIAL_PRINCIPLES.md` §2, §7 |
| `reviewStatus` | enum: `canonical` \| `proposed` \| `pending-review` | Canonical objects are `canonical`; community/AI-originated objects start `pending-review` until an Editor promotes them |
| `locales` | map of locale → localized field overrides | Follows `SUPPORTED_LOCALES` (en/es/fr/de/ja) per `KNOWLEDGE_WORKFLOW.md` §4 |
| `tags` | string[] | Free-form discovery aid, distinct from the controlled relationship vocabulary |
| `relationships` | array of Relationship references | See `KNOWLEDGE_RELATIONSHIPS.md` |

## Supported Object Types and Their Extensions

Each type adds fields on top of the common schema. None of these require a new database; each
maps to an existing or naturally-extended editorial/PocketBase shape.

| Type | Type-specific extension fields | Existing analog |
|---|---|---|
| **Philosophy** | `facetIndex`, `reflection` | The 13 Philosophy facets already in `editorialContent.js` |
| **Essay** | `sections[]`, `citations[]` | Future long-form editorial content |
| **Music** | `artist`, `album`, `duration`, `audioUrl` | `unified_music_library` collection |
| **Concept** | `definition`, `relatedDisciplines[]` | Nodes already derived by `graphBuilder.js` |
| **Question** | `askedBy`, `openStatus` (`open`/`explored`/`resolved`) | New — community contribution surface (§ Community) |
| **Symbol** | `visualRef`, `culturalOrigins[]` | New — referenced from Philosophy/Culture content |
| **Person** | `role`, `sameAs[]` (per `ROADMAP.md` Stage 1) | Existing `Person` JSON-LD entities |
| **Project** | `status`, `contributors[]` | New — Community/Contribute surface |
| **Event** | `date`, `location`, `participants[]` | New — historical-context relationships |
| **Media** | `mediaType`, `sourceUrl`, `license` | Images, audio objects, future video |
| **Journey** | `steps[]` (ordered Knowledge Object references) | Existing "Knowledge Journeys" experience (graph-driven navigation paths) |

## Derived Fields (Never Hand-Authored)

Consistent with `SEMANTIC_PRINCIPLES.md` §1–2, the following are **never** part of the canonical
record itself — they are computed at build time by `generate-graph.mjs`/`graphBuilder.js` and
attached to the Knowledge Object only in the generated graph artifacts (`graph.json`,
`graph.jsonld`, etc.):

- Inbound relationships (who references this object)
- Graph centrality / relationship counts
- Computed "related concepts" surfaced in Knowledge Experiences

## Validation

A Knowledge Object is valid only if:

1. `id` and `canonicalUri` are unique and stable across builds.
2. `type` is one of the 11 supported types above (extending this list is a controlled-vocabulary
   change, documented per `SEMANTIC_PRINCIPLES.md` §3, not an ad hoc addition).
3. `authorship` and `reviewStatus` are present — every object states who is accountable for it.
4. `pending-review` objects never appear in the Canonical Editorial Layer proper; they live in
   PocketBase (or a graph "proposed edges" set) until an Editor promotes them, per
   `AI_COLLABORATION_PROTOCOL.md`.

Validation runs as part of the existing Knowledge Services Layer "Validation Service"
(`apps/web/src/knowledge/services/*`) and the build-time determinism guard
(`DEVELOPMENT_WORKFLOW.md` §6); no new build step is introduced.

## What This Document Does Not Do

- It does not migrate existing content into a new format. Existing Philosophy/Music/Resonance
  records already satisfy this schema informally; formal field renaming (if ever undertaken) is a
  separate, ADR-gated change (`ARCHITECTURE_OVERVIEW.md`).
- It does not add a 12th object type without an ADR.
- It does not change how or where data is stored.
