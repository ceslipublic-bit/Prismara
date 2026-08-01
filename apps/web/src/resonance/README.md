# `apps/web/src/resonance/`

**Purpose:** The Resonance Engine — an optional, human-curated interpretive layer connecting
ideas across the canon (15 controlled resonance types; see
`vault/wiki/PHASE_VII_RESONANCE_ENGINE.md`).

**Contains:** Resonance data model helpers, the `ResonanceThread` component's supporting logic,
and the curation workflow logic used by `ResonanceCurationPage.jsx`.

**Responsibilities:**
- Read/write the PocketBase `resonances` collection via `pocketbaseClient.js`.
- Enforce that AI-authored resonance suggestions (`author_type: 'ai'`) always land as
  `review_status: 'pending'` — never auto-published.

**Depends on:** `apps/web/src/lib/pocketbaseClient.js`, the `resonances` PocketBase collection
schema (`apps/pocketbase/pb_migrations/*.js`).

**Depended on by:** `PhilosophyPage.jsx` (lazy-loaded `ResonanceThread`), `ResonanceCurationPage.jsx`.

**Modification rules:**
- This layer is explicitly optional/interpretive — it must never block rendering of core editorial
  content if resonance data is absent or fails to load (progressive enhancement only).
- Adding a new resonance type is a MINOR change; do not remove an existing type without editorial
  and governance review.
- Never allow AI-authored content to bypass `review_status: 'pending'` — this is a governance
  invariant, not a technical detail (see `AI_WORKFLOW.md`).
