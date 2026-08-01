# PRISMARA — Living Knowledge Implementation Roadmap

**Phase XVII — Living Knowledge Engine.** Documentation-only. Sequences how
`KNOWLEDGE_OBJECT_SCHEMA.md`, `KNOWLEDGE_RELATIONSHIPS.md`, `KNOWLEDGE_EXPERIENCES.md`,
`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`, and `AI_KNOWLEDGE_DISCOVERY.md` get built out over time,
without redesigning the frozen architecture. Each stage below is an ordinary, non-architectural
contribution per `ARCHITECTURE_OVERVIEW.md`'s "What Is Explicitly Not Frozen" — no ADR required
unless explicitly noted.

## Guiding Constraints (carried over from `ROADMAP.md`)

- Every stage preserves current functionality end-to-end (routing, Audio Player, Music Library,
  Donation System, translations, SEO, pre-rendering).
- Every stage is reversible.
- No stage requires a framework, database, or hosting change.
- No stage lets AI or community input become canonical without an Editor's explicit action.

## Stage A — Formalize the Object Model (documentation + light typing)

- Adopt `KNOWLEDGE_OBJECT_SCHEMA.md`'s common fields as the convention for any *new* editorial
  content added going forward (existing content is not required to be retrofitted immediately).
- Add `authorship` and `reviewStatus` fields to new PocketBase collections created for community
  contributions (Stage C), per the schema.
- No change to existing `editorialContent.js` records required.

## Stage B — Extend the Graph's Documentation Surface

- Publish `KNOWLEDGE_RELATIONSHIPS.md`'s mapping table alongside `PHASE_V_SEMANTIC_KNOWLEDGE_GRAPH.md`
  so contributors and AI discovery workflows have one authoritative vocabulary reference.
- Add the `FUTURE_RESEARCH` resonance type to the Resonance Engine's controlled vocabulary via a
  migration to the `resonances` collection's type enum (schema change, ordinary migration, not an
  ADR — it fits the existing Operational Data Layer shape).

## Stage C — Community Contribution Surface (first working slice)

1. Add PocketBase collections for Questions, References, and Discussions (migrations under
   `apps/pocketbase/pb_migrations/*.js`), each with `authorType`, `reviewStatus`, and attribution
   fields per `KNOWLEDGE_OBJECT_SCHEMA.md`.
2. Build a minimal "Contribute" entry point (per `KNOWLEDGE_EXPERIENCES.md`) linked from Philosophy
   and Music Library pages — a form gated behind PocketBase auth, submitting to the new
   collections.
3. Extend `/admin/resonance`'s existing review pattern (or a sibling admin view) to triage the new
   contribution types.
4. Ship Questions first (lowest complexity, highest alignment with existing Resonance Engine
   review flow), then References, then Discussions.

## Stage D — AI Discovery Assistance (opt-in, read-only)

- Wire the five AI Discovery capabilities (`AI_KNOWLEDGE_DISCOVERY.md`) as read-only consumers of
  the Knowledge Services Layer, producing draft resonance/Journey records exactly like the existing
  AI-assist path already scoped for the Resonance Engine (`PHASE_VIII` "Intelligence Layer" in
  `ROADMAP.md`).
- Requires enabling the platform's Integrated AI capability only when this stage is actually
  implemented — this documentation phase does not enable or depend on it.
- Every output lands `pending-review`; no automatic promotion, ever.

## Stage E — Learning Paths / Journeys as a First-Class Experience

- Once Stage C's Question surface has real content and Stage D can propose orderings, implement
  the `Journey` object type as a rendered Knowledge Experience (an ordered walk through existing
  Philosophy/Music/Concept objects), reusing the existing "Knowledge Journeys" mechanism already
  present in the codebase rather than building a new navigation system.

## Stage F — Growth Metrics Instrumentation

- Instrument the counters defined in `KNOWLEDGE_GROWTH_METRICS.md` using existing PocketBase
  collections (counts are queries, not new infrastructure) and surface a lightweight metrics view
  for Editors/Administrators (`ADMINISTRATION_MODEL.md` roles), consistent with `OPERATIONS.md`'s
  existing review cadence.

## Explicit Non-Goals for This Phase

- No SSR, framework swap, or database swap (unchanged from `ROADMAP.md`).
- No automatic publication of AI or community content to canonical status.
- No new top-level navigation hierarchy — Stage C's "Contribute" entry point is additive, per
  `KNOWLEDGE_EXPERIENCES.md`.
- No changes to the Audio Player's global mount boundary, Donation/Checkout flow, or pre-rendering
  pipeline.

## Sequencing Rationale

A (naming convention) and B (vocabulary documentation) are pure documentation/migration hygiene
and unlock everything else without any UI risk. C (community surface) is ordered before D (AI
discovery) because AI discovery is most useful once there is real community-authored content to
relate; D before E because Journeys benefit from both a wider Question/Resonance corpus and
AI-assisted candidate ordering. F is last because metrics are only meaningful once C–E produce
real activity to measure.
