# PRISMARA — Wisdom Prototype Experiences

**Phase XVIII — The Wisdom Engine.** Documentation-only. Designs (specifies, does not implement)
seven prototype experiences that make the Wisdom Engine tangible, built entirely on existing
mechanisms (Knowledge Services Layer, Semantic Knowledge Graph, Resonance Engine, Knowledge Paths)
without new routes, frameworks, or storage engines.

## 1. "What Are You Trying to Understand?"

**Purpose:** Question-first entry point (`QUESTION_CENTERED_EXPLORATION.md`).

**Prototype shape:** A single open prompt (with six quick-start categories — philosophical,
scientific, artistic, ethical, personal reflection, creative inspiration) replacing or preceding a
content menu on `HomePage`. Submitting a question routes through the Entity Resolver/Search
Foundation to either a matched canonical `Question` object or an "open question" acknowledgment
with closest-related objects offered instead.

**Existing mechanism reused:** Knowledge Services Layer (Search Foundation, Entity Resolver).

## 2. Guided Knowledge Journeys

**Purpose:** Present a Knowledge Path (`KNOWLEDGE_PATHS.md`) as a step-by-step guided reading
experience rather than a list.

**Prototype shape:** A linear stepper UI: one Knowledge Object per screen/section, each carrying
its `role` label (opening question, grounding concept, counterargument, reflection, new question)
and a "why this comes next" curator note. Ends on the path's `openEnding` if set, explicitly
framed as an invitation to keep exploring rather than a conclusion.

**Existing mechanism reused:** `Journey`/Knowledge Path object type, existing lazy-loaded page
patterns already used for Philosophy facets.

## 3. Explore Opposing Perspectives

**Purpose:** Surface the "propose alternative viewpoints" and "identify contradictions" AI-guide
behaviors (`AI_AS_GUIDE.md`) as a standalone browsing mode.

**Prototype shape:** Given any canonical object, list objects connected via `CONTRADICTS`
(Semantic Knowledge Graph) or `CONTRAST`/`PARADOX` (Resonance Engine) relationships side by side,
each with its own basis stated plainly — never resolved into a single verdict.

**Existing mechanism reused:** `KNOWLEDGE_RELATIONSHIPS.md` controlled vocabulary, Relationship
Resolver service.

## 4. Resonance Maps

**Purpose:** Visualize the Resonance Layer's aggregate patterns (`RESONANCE_LAYER.md`).

**Prototype shape:** An extension of the existing `GraphExplorerPage.jsx` visual interface, adding
a toggle that highlights edges/nodes with high resonance-pattern signal (frequently explored
journeys, unexpected bridges, recurring themes) — visually distinct from, and clearly labeled
apart from, deterministic canonical graph edges, per `KNOWLEDGE_RELATIONSHIPS.md`'s transparency
requirement (layer/authorType always disclosed).

**Existing mechanism reused:** `GraphExplorerPage.jsx`, `graph.json`, Resonance Engine records.

## 5. Follow an Idea Across Music, Philosophy, and Science

**Purpose:** Concretely demonstrate interdisciplinary connection-following — Prismara's founding
premise — as a guided prototype rather than an abstract claim.

**Prototype shape:** Pick a theme (e.g. "Silence," "Resonance," "Time"); show a single-page
cross-disciplinary thread: the Philosophy facet addressing it, a Music track whose
`MUSICAL_RESONANCE` relationship connects to it, and a scientific Concept object it relates to —
presented as one continuous narrative, each hop labeled with its relationship type.

**Existing mechanism reused:** Cross-Type Relationship Coverage (Phase XVII metric),
`ILLUSTRATES`/`MUSICAL_RESONANCE` relationships.

## 6. Questions Without Answers

**Purpose:** Give unresolved inquiry a first-class, dignified home rather than treating it as
missing content (directly serves the "Unanswered Questions Surfaced" wisdom metric).

**Prototype shape:** A curated listing of canonical and community-proposed `Question` objects with
`openStatus: open`, explicitly framed ("These are open — Prismara does not yet have a canonical
answer, and that is itself worth sitting with") rather than hidden until resolved. Visitors may
propose a reflection or a related Knowledge Path in response.

**Existing mechanism reused:** `Question` object type (`KNOWLEDGE_OBJECT_SCHEMA.md`),
`COMMUNITY_CONTRIBUTION_FRAMEWORK.md` submission pathway.

## 7. Unexpected Connections

**Purpose:** Surface the Resonance Layer's "unexpected conceptual bridges" signal directly to
visitors as a moment of discovery.

**Prototype shape:** A small, clearly-labeled "You might not expect this connects to..." panel
(similar placement to existing Dynamic Context Panels) showing one graph-distant but
resonance-linked object, with its `explanation` always visible — never presented as if it were an
obvious, deterministic relationship.

**Existing mechanism reused:** Dynamic Context Panels (Phase XVII), Resonance Layer pattern
surfacing.

## Cross-Cutting Prototype Constraints

- All seven prototypes are **read-only presentation surfaces** over existing canonical content,
  graph data, and resonance records — none of them writes to canonical content.
- All seven degrade gracefully: if a Knowledge Path, resonance pattern, or AI-guide layer is
  unavailable, the underlying canonical object still renders and functions (`KNOWLEDGE_EXPERIENCES.md`
  §"Progressive Enhancement").
- All seven respect `prefers-reduced-motion` and existing accessibility practice.
- None of the seven is built in this documentation-only phase; each becomes an ordinary,
  non-architectural implementation task staged in `WISDOM_IMPLEMENTATION_ROADMAP.md`.

## What This Document Does Not Do

- It does not implement any of the seven prototypes as working UI/code in this phase.
- It does not introduce new routes — each prototype is designed to live within or alongside
  existing pages (`HomePage`, `GraphExplorerPage`, Philosophy/Music pages).
- It does not require Integrated AI to be enabled for prototypes 1, 2, 4, 5, 6, and 7 (all
  deterministic/graph/resonance-driven); prototype 3's "propose alternative viewpoints" AI-guide
  extension, if AI-generated rather than purely graph-driven, would require Integrated AI per
  `AI_AS_GUIDE.md`'s enablement note.
