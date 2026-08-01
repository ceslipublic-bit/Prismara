# PRISMARA — PHASE VII: Resonance Engine

**Status:** Implemented. Canonical Editorial Layer, Operational Data Architecture, Semantic
Knowledge Graph, and Knowledge Services Layer are unchanged and untouched by this phase.

## 1. Resonance Architecture

The Resonance Engine is a new application layer sitting **on top of** the four immutable
foundations, never inside them:

```
Canonical Knowledge (editorialContent.js)         — facts, never modified
        │  referenced by stable string id (page slug / concept id / track id)
        ▼
Semantic Knowledge Graph (knowledge/graphBuilder.js) — deterministic, derived, build-time
        │
        ▼ (no coupling — separate storage, separate service)
Interpretive Resonance (resonances collection)     — optional, curated, mutable
        │
        ▼
React UI (ResonanceThread, lazy-loaded)             — renders only if curated data exists
```

Resonance entities reference canonical/graph entities by plain string id
(`page:philosophy`, `concept:listening`, `track:<pb-id>`) — the same "join key, not a
schema dependency" convention already used by `audio_play_events.track_id` and
`page_reading_events.page_slug`. No relation field, no foreign key into editorial content:
canonical rendering never waits on, or breaks because of, resonance data.

## 2. Resonance Schema

`apps/web/src/resonance/resonanceSchema.js` (pure data-shape, no PocketBase/React) documents
the `ResonanceRecord` shape; `apps/pocketbase/pb_migrations/1785171700_create_resonances.js`
implements it as the `resonances` collection:

| Field | Type | Notes |
|---|---|---|
| `id` | text (PB default) | unique identifier |
| `source_entity` / `target_entity` | text | string entity references |
| `resonance_type` | select | controlled vocabulary, see §3 |
| `explanation` | text, required | answers "why are these connected?" |
| `confidence_score` | number, optional (0–1) | never shown as a ranking to visitors |
| `author_type` | select (`human`/`ai`) | |
| `author_label` | text | display attribution only, not an authority signal |
| `review_status` | select (`pending`/`approved`/`rejected`) | |
| `language` | text | |
| `created` / `updated` | autodate | |

## 3. Relationship Taxonomy

Fifteen resonance types, each with an explicit semantic definition (see
`resonanceSchema.js` `RESONANCE_TYPES`): `THEMATIC_RESONANCE`, `SYMBOLIC_RESONANCE`,
`PHILOSOPHICAL_RESONANCE`, `MUSICAL_RESONANCE`, `HISTORICAL_RESONANCE`,
`EMOTIONAL_RESONANCE`, `CULTURAL_RESONANCE`, `SCIENTIFIC_RESONANCE`, `ARTISTIC_RESONANCE`,
`PERSONAL_RESONANCE`, `CONTRAST`, `PARADOX`, `COMPLEMENT`, `EVOLUTION`, `INSPIRATION`. This
vocabulary is deliberately separate from the Semantic Knowledge Graph's factual
`RELATIONSHIP_TYPES` (Phase V) — resonance is interpretation, not fact, and the two
vocabularies must never be merged.

## 4. Curation Workflow

`/admin/resonance` (`ResonanceCurationPage.jsx`, admin-only, self-guarded via
`currentUser.role === 'admin'` — same pattern as `PricingManagementPage.jsx`):

1. An admin creates a resonance by entering source/target entity ids, a type, and a required
   explanation.
2. **Human-authored entries are `approved` immediately** — humans are the final authority and
   need no further review step.
3. **AI-authored entries always start `pending`** and are invisible to the public site until
   a human explicitly clicks Approve.
4. Admins can approve, reject, or delete any resonance at any time; nothing here ever writes
   to `editorialContent.js`, the `unified_music_library`, or the generated graph files.

PocketBase access rules encode this: `listRule`/`viewRule` are public (`""`, read-only
exploration for everyone), `createRule`/`updateRule`/`deleteRule` require
`@request.auth.role = 'admin'`.

## 5. AI Assistance Strategy

Today's implementation provides the **guardrail**, not the AI itself: the `author_type: 'ai'`
+ mandatory `pending` review status is the enforcement mechanism that keeps any future AI
suggestion tool safely downstream of human review. A future AI drafting tool (Phase VIII —
Intelligence Layer) would call `createResonance({ authorType: 'ai', ... })` through the same
`resonanceService.js` used by the curation UI — it cannot bypass review, cannot edit
canonical content (no such API surface exists in this service), and cannot delete or
overwrite existing human-curated resonance (only an admin action can).

## 6. User Experience Design

`ResonanceThread.jsx` renders a collapsed "This resonates with…" panel beneath a page's
content (wired into Philosophy as the reference implementation). Behavior:
- **Collapsed by default** — visitors opt in to explore, nothing is pushed at them.
- **No ranking, no scores shown** — entries render in curation order; `confidence_score` is
  stored for future editorial tooling but never surfaced as a popularity signal.
- **Every entry carries its explanation** — no bare "related" link ever appears without the
  "why."
- **Renders nothing when no curated resonance exists** — the page is 100% identical to a
  pre-Phase-VII build in that case.

## 7. Performance Assessment

- `ResonanceThread` is `React.lazy()`-loaded and wrapped in `<Suspense fallback={null}>` —
  it ships as its own chunk, is not part of the Philosophy page's initial JS, and renders
  `null` until its own PocketBase fetch resolves.
- `useResonance()` only fetches when a component actually mounts and passes an `entity` —
  no resonance query runs during initial page load, build-time pre-rendering, or on pages
  that don't opt in.
- The `resonances` collection is indexed on `source_entity`, `target_entity`, and
  `review_status` for fast lookups as curated volume grows.
- Static pre-rendering (`scripts/prerender.mjs`) is unaffected: `ResonanceThread` is a
  client-only, post-hydration enhancement, matching the existing pattern for Music
  Library/Donations (Dynamic, never pre-rendered).

## 8. Future Compatibility

Nothing here needs to change to support, later: constellation/graph visualizations (read
`resonanceService.listAllResonances()` and feed a graph renderer), interactive maps,
educational pathways ("journey through resonance" = a chain traversal over
`source_entity`/`target_entity`), research exploration tooling, AI-assisted learning
(Phase VIII), or a public read-only API (the same `resonanceService.js` query shape maps
directly onto an Express/PocketBase REST endpoint with no schema change).

## 9. Modified / Added Files

**Added:**
- `apps/pocketbase/pb_migrations/1785171700_create_resonances.js`
- `apps/web/src/resonance/resonanceSchema.js`
- `apps/web/src/resonance/resonanceService.js`
- `apps/web/src/hooks/useResonance.js`
- `apps/web/src/components/resonance/ResonanceThread.jsx`
- `apps/web/src/pages/ResonanceCurationPage.jsx`
- `vault/wiki/PHASE_VII_RESONANCE_ENGINE.md` (this document)

**Modified:**
- `apps/web/src/pages/PhilosophyPage.jsx` — added lazy-loaded `ResonanceThread` mount point
  (reference implementation; no other visual/content change).
- `apps/web/src/App.jsx` — added `/admin/resonance` route (self-guarded, admin-only page).
- `ROADMAP.md` — added Phase VII summary and renamed the forward-looking AI phase to
  "Phase VIII: Intelligence Layer."

**Not changed:** editorial content, the Semantic Knowledge Graph generator/services, all
existing routes/URLs, Music Library, Audio Player, Donation System, translations, SEO
metadata, pre-rendering pipeline, and 100% of prior functionality.

## 10. Implementation Summary

The Resonance Engine ships as a fully optional, independently stored, human-curated
(AI-assisted-in-future) interpretive layer. It cannot alter canonical facts, cannot become
the source of truth, degrades to "renders nothing" when empty or unavailable, and adds zero
weight to any page's initial render. Canonical Editorial Layer, Operational Data
Architecture, Semantic Knowledge Graph, and Knowledge Services Layer remain exactly as they
were before this phase.
