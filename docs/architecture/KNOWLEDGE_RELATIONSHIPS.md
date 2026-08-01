# PRISMARA — Knowledge Relationships

**Phase XVII — Living Knowledge Engine.** Documentation-only. Extends the existing Semantic
Knowledge Graph relationship vocabulary (`PHASE_V_SEMANTIC_KNOWLEDGE_GRAPH.md`, `graphBuilder.js`)
to explicitly cover the relationship categories named in Phase XVII, without changing the graph's
generation mechanism, storage, or the one-directional data flow in `ARCHITECTURE_OVERVIEW.md`.

## Principle

Per `SEMANTIC_PRINCIPLES.md` §1–3: relationships are **derived, never authoritative**, generated
**deterministically at build time**, and drawn from a **controlled, documented vocabulary**. This
document is that documentation for the Phase XVII relationship categories; it does not authorize
ad hoc relationship invention at content-authoring time.

## Phase XVII Relationship Categories → Existing Controlled Vocabulary

Phase XVII names nine relationship categories in plain language. Each maps onto the existing
18-type controlled vocabulary already established in `graphBuilder.js`
(`PHASE_V_SEMANTIC_KNOWLEDGE_GRAPH.md`) plus the Resonance Engine's 15 resonance types
(`PHASE_VII_RESONANCE_ENGINE.md`). No new relationship type is introduced without the ADR process
this table intentionally avoids triggering, because every category already has a home:

| Phase XVII category | Maps to existing type(s) | Layer |
|---|---|---|
| Related concepts | `RELATES_TO`, `CONNECTS_TO` | Semantic Knowledge Graph |
| Inspirations | `INSPIRES` | Semantic Knowledge Graph |
| Influences | `INFLUENCES`, `DERIVED_FROM` | Semantic Knowledge Graph |
| Questions | `MENTIONS` (object → Question) | Semantic Knowledge Graph + Question object type |
| Contradictions | `CONTRADICTS`; resonance type `CONTRAST`, `PARADOX` | Semantic Knowledge Graph + Resonance Engine |
| Supporting works | `SUPPORTS`, `CITES` | Semantic Knowledge Graph |
| Musical interpretations | `ILLUSTRATES`; resonance type `MUSICAL_RESONANCE` | Semantic Knowledge Graph + Resonance Engine |
| Historical context | `PRECEDES`, `SUCCEEDS`; resonance type `HISTORICAL_RESONANCE` | Semantic Knowledge Graph + Resonance Engine |
| Future research directions | New interpretive category, see below | Resonance Engine (interpretive layer) |

## "Future Research Directions" — New Interpretive Resonance Type

Of the nine categories, only "future research directions" has no existing analog. Rather than
add an 19th deterministic graph relationship type (which would need to be derivable from canonical
content alone, and "what to research next" is inherently interpretive, not derivable), it is
added as a 16th **Resonance type**:

- **`FUTURE_RESEARCH`** — human- or AI-proposed, always `review_status: 'pending'` until an Editor
  accepts it, exactly like every other resonance type (`PHASE_VII_RESONANCE_ENGINE.md`,
  `SEMANTIC_PRINCIPLES.md` §6). Represents an open direction of inquiry a Knowledge Object invites,
  not an assertion of established relationship.

This is the only vocabulary addition in Phase XVII, and it is interpretive (Resonance Engine),
never a Semantic Knowledge Graph deterministic relationship — consistent with
`SEMANTIC_PRINCIPLES.md` §1 ("never a source of truth").

## Relationship Record Shape

Every relationship — deterministic (graph) or interpretive (resonance) — carries:

| Field | Description |
|---|---|
| `sourceId` / `targetId` | Canonical ids of the two Knowledge Objects |
| `type` | One of the controlled vocabulary values above |
| `layer` | `graph` (deterministic) or `resonance` (interpretive) |
| `direction` | `directed` or `bidirectional` |
| `authorType` | `system` (graph-derived), `human`, or `ai` (resonance only) |
| `reviewStatus` | `accepted` (graph relationships are auto-accepted, being deterministic) or `pending` / `approved` / `rejected` (resonance relationships) |
| `explanation` | Short human-readable rationale, required for AI-proposed resonances (`SEMANTIC_PRINCIPLES.md` §6) |
| `version` | Monotonically increasing per relationship, so edits are traceable |
| `createdAt` | Timestamp of first proposal/generation |

## Transparency, Versioning, Traceability

- **Transparent**: every relationship's `type`, `layer`, and `authorType` are visible wherever the
  relationship is surfaced in a Knowledge Experience (§ `KNOWLEDGE_EXPERIENCES.md`) — no relationship
  is presented as fact without disclosing whether it is derived or human/AI-proposed.
- **Versioned**: Semantic Knowledge Graph relationships are versioned implicitly by build/commit
  (deterministic regeneration, `graph.json` is diffable in git history). Resonance relationships
  carry an explicit `version` field incremented on edit, per the Resonance Engine's existing
  curation workflow.
- **Traceable**: every relationship resolves back to the canonical objects and, for resonances, to
  the human Editor or AI-draft session that proposed it (`author_type` field,
  `AI_COLLABORATION_PROTOCOL.md` §"Attributability").

## Validation

`generate-graph.mjs`'s existing integrity validation (`SEMANTIC_PRINCIPLES.md` §7) already fails
the build on broken references or orphan nodes; this continues to apply unchanged. Resonance
relationships continue to validate through the existing Resonance Engine curation workflow and
admin review at `/admin/resonance`.

## What This Document Does Not Do

- It does not add a 19th deterministic graph relationship type.
- It does not change `generate-graph.mjs`'s generation mechanism.
- It does not allow AI or community submissions to bypass `review_status: 'pending'`.
