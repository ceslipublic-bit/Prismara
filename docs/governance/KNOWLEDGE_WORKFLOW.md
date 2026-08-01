# PRISMARA — Knowledge Growth Workflows

How Prismara's body of knowledge grows over time, consistent with `EDITORIAL_PRINCIPLES.md`,
`SEMANTIC_PRINCIPLES.md`, and the layer boundaries in `ARCHITECTURE_OVERVIEW.md`. Every workflow
below ends in a human-reviewed, attributed commit — never a silent or automated publish.

## 1. New Philosophical Articles

1. Draft content (human-authored, or AI-drafted per `AI_CONTRIBUTING.md` and reviewed before use)
   as an addition to `apps/web/src/content/editorialContent.js`, following the existing facet
   structure established on `/philosophy` (see the 13-facet pattern already in place).
2. Validate against `editorialSchema.js`.
3. Open a PR per `FIRST_CONTRIBUTION.md` §3–6; an Editor reviews for `EDITORIAL_PRINCIPLES.md`
   compliance (truthfulness, coherence with existing content, proper attribution).
4. On merge, the next build's `generate-graph.mjs` pass automatically derives new Semantic
   Knowledge Graph nodes/relationships from the new content — no manual graph editing.
5. Record the addition in `CHANGELOG.md` under "Added".

## 2. Music Publications

1. New tracks/albums are added to the PocketBase `unified_music_library` collection (Operational
   Data Layer) — schema changes, if any, go through a migration file, never a runtime write to
   schema.
2. Confirm metadata completeness (title, artist, album, duration, audio URL) since this feeds both
   playback and `MusicRecording`/`MusicAlbum` JSON-LD (`structuredData.js`).
3. No code change is required for ordinary catalog additions — the Music Library page already
   renders the full, unpaginated catalog.

## 3. Editorial Revisions

1. Revisions to existing canonical content are still edits to `editorialContent.js` — treated with
   the same review rigor as new content, per `EDITORIAL_PRINCIPLES.md` §7 (deliberate, attributed,
   reviewable, auditable, minimal, reversible).
2. If a revision changes an entity's identity or meaningfully alters graph relationships, rebuild
   and diff `graph.json` to confirm the change is intentional and deterministic
   (`DEVELOPMENT_WORKFLOW.md` §6).
3. Removal of any published content is a MAJOR-level compatibility concern under
   `VERSIONING.md` and requires editorial review, not just a technical PR.

## 4. Translations

1. New or updated locale strings go into `src/lib/translations.js`, keyed consistently with
   existing entries; never hardcode user-facing copy elsewhere.
2. New editorial content should ship with translations for the existing `SUPPORTED_LOCALES`
   (en/es/fr/de/ja) where feasible; if not immediately available, the existing fallback behavior
   in `LanguageContext` applies rather than blocking publication.
3. AI may assist by drafting a translation for human review (see `AI_COLLABORATION_PROTOCOL.md`)
   — an AI-drafted translation is never merged without a human check for accuracy and tone.
4. Adding a new locale entirely is a MINOR release per `VERSIONING.md` and should extend
   `SUPPORTED_LOCALES`, hreflang generation, and the pre-render pipeline together, per
   `CONTRIBUTING.md`'s "route added together" convention.

## 5. Knowledge Graph Expansion

1. The graph is **derived, never hand-edited** (`SEMANTIC_PRINCIPLES.md` §1–2). Expansion happens
   by adding canonical content or, for a genuinely new relationship/resonance type, by extending
   the controlled vocabulary in `graphBuilder.js` (relationship types) or the Resonance Engine's
   15-type vocabulary (`PHASE_VII_RESONANCE_ENGINE.md`) — both deliberate, documented additions,
   never invented ad hoc per entry.
2. Any new relationship type is documented in the relevant phase/architecture doc alongside the
   code change, keeping vocabulary and documentation in sync.
3. Run the determinism guard (`DEVELOPMENT_WORKFLOW.md` §6) after any graph-affecting change.

## 6. Community Contributions

1. External contributors follow `FIRST_CONTRIBUTION.md` end-to-end: fork/branch, change within
   the correct layer, verify (`npm run lint && npm run build`), open a PR.
2. Contributions to canonical content or governance always route through the corresponding human
   review pathway (`EDITORIAL_PRINCIPLES.md` for content, `DECISION_PROCESS.md` for governance) —
   a Contributor role (per `ADMINISTRATION_MODEL.md`) cannot publish directly.
3. Resonance suggestions from the community (if a submission surface is later added) land as
   `review_status: 'pending'` exactly like AI-authored ones, requiring Editor approval.

## 7. AI-Assisted Research

1. AI may analyze existing canonical content and the Semantic Knowledge Graph to surface candidate
   Resonance Engine links, summarize thematic patterns, or draft citation/timeline groupings using
   the existing Knowledge Services Layer (`apps/web/src/knowledge/services/*`) — read-only
   consumption, never a write path into canonical content.
2. Every AI-surfaced candidate is a **proposal**: it lands with `author_type: 'ai'` and
   `review_status: 'pending'` (resonances) or as a draft PR/diff (editorial/graph-vocabulary
   changes) — never auto-published.
3. See `AI_COLLABORATION_PROTOCOL.md` for the full boundary of what AI may and may not do across
   all of the above workflows.

## Layer Discipline Reminder

Every workflow above respects the one-directional data flow in `ARCHITECTURE_OVERVIEW.md`:
Editorial Content → Graph → Services → Experiences → UI. No workflow writes back up the stack.
