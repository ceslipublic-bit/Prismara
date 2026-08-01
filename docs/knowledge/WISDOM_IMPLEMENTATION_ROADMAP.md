# PRISMARA — Wisdom Implementation Roadmap

**Phase XVIII — The Wisdom Engine.** Documentation-only. Stages how the Wisdom Engine's
documented model (`WISDOM_ENGINE_VISION.md`, `KNOWLEDGE_PATHS.md`, `QUESTION_CENTERED_EXPLORATION.md`,
`RESONANCE_LAYER.md`, `AI_AS_GUIDE.md`, `WISDOM_METRICS.md`, `WISDOM_PROTOTYPE_EXPERIENCES.md`) is
implemented over time, without any step requiring architectural redesign
(`ARCHITECTURE_OVERVIEW.md` Version 1.0 remains frozen throughout).

## Guiding Constraint

Every stage below must preserve current functionality end-to-end (routing, Audio Player, Music
Library, Donation System, translations, SEO, existing Resonance Engine curation) and must be
reversible, exactly as `ROADMAP.md`'s Stage 0 constraint already establishes for prior phases.

## Stage A — Documentation Foundation (this phase, complete)

- All nine Phase XVIII documents created; `PRISMARA_MANIFESTO.md`, `ROADMAP.md`,
  `ARCHITECTURE_OVERVIEW.md` updated to reflect the vision evolution.
- No application code changed.

## Stage B — Knowledge Path Schema (low risk)

- Add `knowledge_paths` PocketBase collection via migration
  (`apps/pocketbase/pb_migrations/*.js`), fields per `KNOWLEDGE_PATHS.md` §"Schema", storing
  `pending-review`/`proposed` paths (AI- or community-originated).
- Canonical (Editor-authored) Knowledge Paths may instead live in `editorialContent.js` as a new
  `Journey`-typed entry, consistent with `KNOWLEDGE_OBJECT_SCHEMA.md`'s existing "hybrid" storage
  pattern.
- Extend the existing Validation Service to check `steps[].objectId` referential integrity for
  Knowledge Paths, reusing the same integration point already used for graph validation.

## Stage C — Question-Centered Entry Point (low-medium risk, presentation only)

- Add the "What are you trying to understand?" prompt and six quick-start categories to
  `HomePage.jsx`, wired to the existing Knowledge Services Layer's Search Foundation/Entity
  Resolver — no new backend logic, purely a new UI entry point over existing read-only services.
- Add a `Question`-type PocketBase collection (or extend an existing operational collection) for
  visitor-submitted open questions, following the exact non-runtime-schema-write discipline used
  for `resonances`.

## Stage D — Resonance Layer Aggregation (medium risk, additive)

- Define and compute the four Resonance Layer signals (frequently explored journeys, unexpected
  bridges, recurring themes, emerging questions) as a scheduled or on-demand aggregation over
  `graph.json` and the `resonances` collection — computed on demand (per `WISDOM_METRICS.md`
  "Reporting Cadence"), not via a background job (Express does not support cron/scheduled jobs;
  aggregation runs at build time or on Editor-triggered request, never via `setInterval`/queue).
- Extend `/admin/resonance` with a read-only "patterns" view surfacing these aggregates to
  Editors, changing no existing curation behavior.

## Stage E — Guided Prototype Experiences (medium risk, presentation only)

- Implement prototypes 1, 2, 4, 5, 6, 7 from `WISDOM_PROTOTYPE_EXPERIENCES.md` as new,
  purely-presentational components/pages consuming existing Knowledge Services, graph data, and
  Resonance Engine records — no canonical-content mutation.
- Prototype 3 (Explore Opposing Perspectives) ships in its deterministic, graph-driven form
  (`CONTRADICTS`/`CONTRAST`/`PARADOX` relationships) at this stage without requiring AI.

## Stage F — AI-as-Guide Activation (opt-in, requires Integrated AI)

- Only if/when Integrated AI is explicitly enabled: wire AI-guide behaviors
  (`AI_AS_GUIDE.md` §"Six Guide Behaviors") into a chat/prompt surface, gated behind PocketBase
  auth per the platform's default login-required posture for AI features, unless the site owner
  explicitly requests a public/no-login experience.
- Every AI output at this stage lands as `pending-review` exactly as already specified — no change
  to the human-checkpoint model.

## Stage G — Wisdom Metrics Instrumentation (low risk, privacy-constrained)

- Implement anonymous, aggregated exploration-pattern capture (steps per session, concept
  diversity, cross-type traversal) feeding `WISDOM_METRICS.md`'s core metrics — no individual
  identifiers stored, no new third-party analytics service.
- Surface Wisdom Metrics in the same operational review rhythm as `KNOWLEDGE_GROWTH_METRICS.md`
  (`MAINTENANCE_SCHEDULE.md`, `OPERATIONS.md`), not as a new standalone dashboard product.

## Sequencing Rationale

Stages are ordered by risk and dependency, mirroring `ROADMAP.md`'s existing rationale: Stage B is
pure schema/data modeling (no rendering change); Stage C is a new but purely additive UI entry
point over already-existing read-only services; Stage D aggregates data that already exists;
Stage E is presentation-only over Stage B–D's outputs; Stage F is deliberately last among
build-out stages because it is the only one requiring a new service enablement (Integrated AI) and
carries the AI-collaboration guardrails that deserve the most deliberate rollout; Stage G can run
in parallel with C–E once a privacy-preserving aggregation approach is agreed, since it depends
only on already-emitted exploration events, not on any other stage's UI being complete.

## What This Roadmap Explicitly Does Not Do

- It does not schedule real dates or commit implementation to this Phase XVIII documentation pass.
- It does not touch the Audio Player, Music Library interactivity, Donation System, or checkout
  flow's rendering mode.
- It does not introduce SSR, a different framework, or a different database at any stage.
- It does not treat Stage F (AI activation) as required — Stages B, C, D, E, and G deliver the
  full Wisdom Engine experience without AI, per `AI_AS_GUIDE.md`'s enablement note.
