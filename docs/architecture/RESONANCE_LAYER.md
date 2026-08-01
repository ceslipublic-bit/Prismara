# PRISMARA — The Resonance Layer

**Phase XVIII — The Wisdom Engine.** Documentation-only. Extends the existing Semantic Knowledge
Graph (Phase V) and Resonance Engine (Phase VII) with a **Resonance Layer** — an aggregation and
surfacing convention, not a new persistence mechanism, new relationship type, or new architectural
layer. Consistent with `SEMANTIC_PRINCIPLES.md` §1 ("relationships are derived, never
authoritative") and §6 (resonances are always proposals).

## Definition

A **Resonance** (as already defined in `PHASE_VII_RESONANCE_ENGINE.md` and
`KNOWLEDGE_RELATIONSHIPS.md`) represents a meaningful relationship validated through editorial
judgment and/or recurring patterns of exploration. The **Resonance Layer** is the Phase XVIII name
for the aggregate view across all resonances plus the graph — the place where patterns *across*
individual resonances become visible, rather than a single relationship at a time.

## The Absolute Rule

**Resonance shall never automatically alter canonical knowledge.** This restates, and does not
weaken, `SEMANTIC_PRINCIPLES.md` §1–2 and `PRISMARA_MANIFESTO.md` §4.2–4.3. The Resonance Layer
only ever *surfaces* candidates; an Editor decides which become canonical, exactly as the existing
`/admin/resonance` curation workflow already requires.

## What the Resonance Layer Surfaces

| Signal | What it is | Source |
|---|---|---|
| **Frequently explored journeys** | Knowledge Paths or graph traversals that recur across many anonymous sessions | Aggregated, privacy-preserving exploration analytics (`WISDOM_METRICS.md`) |
| **Unexpected conceptual bridges** | Graph-distant objects that keep appearing together in exploration, resonance proposals, or AI discovery output | Cross-referencing `graph.json` distance with resonance/session aggregates |
| **Recurring interdisciplinary themes** | Tags/themes that repeat across Philosophy, Music, Science, Arts objects | Existing Taxonomy Service (`apps/web/src/knowledge/services/*`) plus resonance `type` frequency |
| **Emerging questions** | `Question`-type objects (canonical or community-proposed) gaining relationships or repeated exploration without yet having a canonical answer | `Question` object `openStatus`, per `KNOWLEDGE_OBJECT_SCHEMA.md` |

None of these four signals is itself a new relationship type in the controlled vocabulary
(`KNOWLEDGE_RELATIONSHIPS.md`) — each is a *view* over existing resonance records, existing graph
edges, and existing (privacy-preserving) exploration aggregates.

## Relationship to the Existing Resonance Engine

| Existing (Phase VII) | Resonance Layer addition (Phase XVIII) |
|---|---|
| 15 resonance types + `FUTURE_RESEARCH` (Phase XVII) | Unchanged — no new resonance type is introduced by the Resonance Layer itself |
| Single resonance record, human- or AI-proposed, `review_status: pending` | Resonance Layer aggregates many records into pattern-level views (§ above) |
| `/admin/resonance` curation for one record at a time | Extended (implementation-time, non-architectural) with a pattern dashboard so Editors see *which patterns* are recurring before deciding which underlying resonances to promote |

## Editorial Authority Over Canonicalization

Editors remain solely responsible for deciding which resonances — individual or pattern-surfaced —
become canonical, per the existing role model (`ADMINISTRATION_MODEL.md`) and curation workflow.
The Resonance Layer's aggregate views are a *decision aid*, never a decision-maker:

```
Resonance Layer surfaces a pattern (frequent journey / bridge / theme / emerging question)
        ↓
Editor reviews the pattern and the individual resonances/objects behind it
        ↓
Editor may: promote one or more underlying resonances to canonical,
            commission a new Knowledge Path, open a new canonical Question,
            or take no action
        ↓
Canonical knowledge changes only through this explicit, attributed, human step
```

## Privacy Constraint

Exploration-pattern signals that feed the Resonance Layer must be aggregated and
non-identifying — no session, visitor, or account is ever named or profiled in a surfaced pattern.
See `WISDOM_ENGINE_VISION.md`'s Privacy by Design carry-through and `WISDOM_METRICS.md` for the
full constraint.

## What This Document Does Not Do

- It does not add a new relationship type to the controlled vocabulary
  (`KNOWLEDGE_RELATIONSHIPS.md`) — all four surfaced-pattern kinds are views over existing types.
- It does not allow any automated process to write `review_status: approved` — that remains an
  exclusively human, Editor-level action.
- It does not introduce individual-level analytics or profiling of any kind.
- It does not require a new database — pattern aggregation reads from `graph.json`, the existing
  `resonances` collection, and privacy-preserving exploration aggregates already scoped in
  `WISDOM_METRICS.md`.
