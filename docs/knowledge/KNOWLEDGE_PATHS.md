# PRISMARA — Knowledge Paths

**Phase XVIII — The Wisdom Engine.** Documentation-only. Introduces **Knowledge Path** as a 12th
Knowledge Object type, extending `KNOWLEDGE_OBJECT_SCHEMA.md` without altering the common schema,
storage model, or the frozen architecture (`ARCHITECTURE_OVERVIEW.md`).

## Definition

A **Knowledge Path** is an intentional, ordered sequence of Knowledge Objects representing a
meaningful intellectual journey — a curated route through the graph, not an automatically
generated list.

Example:

```
Question → Concept → Essay → Music → Counterargument → Reflection → Meditation → New Question
```

A Knowledge Path is deliberately allowed to end on a *new, open* question rather than a
conclusion — consistent with `PRISMARA_MANIFESTO.md`'s Section 0 evolution: wisdom is measured by
depth of understanding, not by arriving at a final answer.

## Relationship to the Existing `Journey` Type

`KNOWLEDGE_OBJECT_SCHEMA.md` already defines a `Journey` type (`steps[]`, ordered Knowledge Object
references) under Phase XVII. **Knowledge Path is the Phase XVIII name and fuller specification of
that same object type** — no 13th type is introduced. `Journey` remains the schema identifier;
"Knowledge Path" is the wisdom-cultivation framing used in product copy and this document family.
This avoids adding a controlled-vocabulary type without an ADR, per `ARCHITECTURE_OVERVIEW.md`.

## Schema

A Knowledge Path carries the full common Knowledge Object schema
(`KNOWLEDGE_OBJECT_SCHEMA.md` §"Common Canonical Schema") plus:

| Field | Type | Description |
|---|---|---|
| `steps[]` | ordered array of `{ objectId, objectType, role, note }` | The sequence itself. `role` is a short label (`opening question`, `grounding concept`, `counterargument`, `reflection`, `new question`, etc.) — not a controlled vocabulary, a curatorial note. |
| `theme` | string | The intellectual thread the path follows (e.g. "Silence and Attention across Philosophy and Music") |
| `estimatedDepth` | enum: `introductory` \| `intermediate` \| `deep` | Sets reader expectation, never gates access |
| `openEnding` | boolean | Whether the path deliberately ends on an unresolved question rather than a synthesis |
| `curatorNote` | string | Why this sequence was assembled this way — required for `canonical` paths (transparency, `EDITORIAL_PRINCIPLES.md` §7) |

## Lifecycle: Versioned, Editable, Attributable, Reviewable

| Property | How it is satisfied |
|---|---|
| **Versioned** | `version` field (from the common schema) increments on every edit to `steps[]`, `theme`, or `curatorNote`; prior versions remain retrievable for audit, mirroring the Resonance Engine's existing versioning discipline (`KNOWLEDGE_RELATIONSHIPS.md`) |
| **Editable** | Only the object's steps, theme, and notes are editable — the canonical objects it references are never modified as a side effect (`PRISMARA_MANIFESTO.md` §4.3) |
| **Attributable** | `authorship` (from the common schema): `authorType` of `human`, `ai-drafted-human-reviewed`, or `community` (new value for Phase XVIII, see below), with named/attributed `attribution` |
| **Reviewable** | `reviewStatus`: `canonical` \| `proposed` \| `pending-review`, exactly as defined in `KNOWLEDGE_OBJECT_SCHEMA.md`. A Knowledge Path never becomes `canonical` without Editor approval |

## Origination

A Knowledge Path may originate from three sources, all converging on the same `pending-review`
checkpoint before becoming canonical:

1. **Editorial** — an Editor deliberately assembles a path (starts `proposed`, promoted directly
   by that Editor or a second reviewer per `EDITORIAL_PRINCIPLES.md`'s review process).
2. **AI-drafted** — AI proposes a candidate sequence per `AI_AS_GUIDE.md` §"Generate Learning
   Journeys" (starts `pending-review`, `authorType: 'ai-drafted-human-reviewed'`).
3. **Community-proposed** — a visitor proposes an "alternative pathway"
   (`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`), starting `pending-review`, `authorType: 'community'`.

No path skips `pending-review` regardless of origin, mirroring the equal-treatment principle
already established for AI vs. community resonances in `AI_KNOWLEDGE_DISCOVERY.md`.

## Storage

Consistent with `KNOWLEDGE_OBJECT_SCHEMA.md` §"Where a Knowledge Object Lives": canonical Knowledge
Paths (author = Editor, `reviewStatus: canonical`) live alongside other canonical objects; every
`proposed`/`pending-review` Knowledge Path (AI- or community-originated) lives as an **operational
record** in PocketBase, following the same non-runtime-schema-write, migration-based discipline as
the `resonances` collection. No new persistence engine is introduced; a `knowledge_paths` PocketBase
collection (schema change via `pb_migrations/*.js` when implemented) is the natural home, per
`LIVING_KNOWLEDGE_IMPLEMENTATION.md`'s established pattern.

## Validation

A Knowledge Path is valid only if:

1. Every `steps[].objectId` resolves to an existing, valid Knowledge Object (no dangling
   references) — checked by the existing Validation Service (`apps/web/src/knowledge/services/*`).
2. `steps[]` has at least two entries and a coherent `theme`.
3. `curatorNote` is present for any path with `reviewStatus: canonical`.
4. `authorship` and `reviewStatus` are present, per the common schema's own validation rule.

## What This Document Does Not Do

- It does not add a 13th Knowledge Object type — Knowledge Path is the Phase XVIII specification
  of the existing `Journey` type.
- It does not allow a Knowledge Path to alter, reorder, or annotate the canonical objects it
  references — it only sequences read-only references to them.
- It does not create a PocketBase collection in this documentation pass; that remains an ordinary,
  migration-based implementation step per `WISDOM_IMPLEMENTATION_ROADMAP.md`.
