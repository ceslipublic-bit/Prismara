/**
 * PRISMARA — PHASE VII: Resonance Engine — Schema & Relationship Taxonomy
 * ----------------------------------------------------------------------
 * Pure data-shape + vocabulary module. No React, no PocketBase, no
 * network calls — mirrors the discipline already established by
 * `content/editorialSchema.js` and `knowledge/graphBuilder.js`.
 *
 * The Resonance Engine is a separate application layer sitting ON TOP of
 * the immutable Canonical Editorial Layer, Operational Data Architecture,
 * Semantic Knowledge Graph, and Knowledge Services Layer. It never reads
 * or writes those layers' storage — it only references their entities by
 * stable string identifier (a page slug, a philosophy concept id, or a
 * `unified_music_library` record id), exactly like the existing
 * `audio_play_events.track_id` / `page_reading_events.page_slug` join
 * convention documented in PHASE_IV_2_OPERATIONAL_DATA_ARCHITECTURE.md.
 *
 * @typedef {Object} ResonanceRecord
 * @property {string} id                 - PocketBase record id (unique identifier)
 * @property {string} source_entity      - canonical entity reference (e.g. "page:philosophy", "concept:listening", "track:<id>")
 * @property {string} target_entity      - canonical entity reference
 * @property {ResonanceType} resonance_type
 * @property {string} explanation        - required — answers "why are these connected?"
 * @property {number} [confidence_score] - optional, 0..1
 * @property {'human'|'ai'} author_type
 * @property {string} [author_label]     - display name / attribution, never a source of authority
 * @property {'pending'|'approved'|'rejected'} review_status
 * @property {string} [language]
 * @property {string} created
 * @property {string} updated
 */

/** Controlled vocabulary of resonance types, each with an explicit semantic definition. */
export const RESONANCE_TYPES = Object.freeze({
  THEMATIC_RESONANCE: {
    label: 'Thematic Resonance',
    definition: 'Two entities explore the same underlying theme or question, even through different forms or eras.',
  },
  SYMBOLIC_RESONANCE: {
    label: 'Symbolic Resonance',
    definition: 'Two entities share or echo a symbol, image, or motif that carries meaning beyond its literal content.',
  },
  PHILOSOPHICAL_RESONANCE: {
    label: 'Philosophical Resonance',
    definition: 'Two entities engage the same philosophical inquiry — about consciousness, ethics, meaning, or being.',
  },
  MUSICAL_RESONANCE: {
    label: 'Musical Resonance',
    definition: 'Two entities share a musical quality — a mode, rhythm, texture, or compositional idea.',
  },
  HISTORICAL_RESONANCE: {
    label: 'Historical Resonance',
    definition: 'Two entities are linked by a shared historical moment, lineage, or influence across time.',
  },
  EMOTIONAL_RESONANCE: {
    label: 'Emotional Resonance',
    definition: 'Two entities evoke a related emotional register or felt experience in the listener/reader.',
  },
  CULTURAL_RESONANCE: {
    label: 'Cultural Resonance',
    definition: 'Two entities draw on or speak to a shared cultural context, tradition, or practice.',
  },
  SCIENTIFIC_RESONANCE: {
    label: 'Scientific Resonance',
    definition: 'Two entities are connected through a shared scientific idea, principle, or way of observing the world.',
  },
  ARTISTIC_RESONANCE: {
    label: 'Artistic Resonance',
    definition: 'Two entities share an artistic sensibility, technique, or aesthetic lineage.',
  },
  PERSONAL_RESONANCE: {
    label: 'Personal Resonance',
    definition: 'A curator identifies a private, felt connection between two entities that may not be objectively provable but is worth surfacing.',
  },
  CONTRAST: {
    label: 'Contrast',
    definition: 'Two entities illuminate each other by standing in opposition or tension.',
  },
  PARADOX: {
    label: 'Paradox',
    definition: 'Two entities appear to contradict one another yet are both true — the tension itself is the insight.',
  },
  COMPLEMENT: {
    label: 'Complement',
    definition: 'Two entities complete or balance one another, each supplying what the other lacks.',
  },
  EVOLUTION: {
    label: 'Evolution',
    definition: 'One entity can be read as a later development, refinement, or transformation of the other.',
  },
  INSPIRATION: {
    label: 'Inspiration',
    definition: 'One entity directly or indirectly inspired the creation or shape of the other.',
  },
});

export const RESONANCE_TYPE_KEYS = Object.keys(RESONANCE_TYPES);

export const AUTHOR_TYPES = Object.freeze({
  HUMAN: 'human',
  AI: 'ai',
});

export const REVIEW_STATUSES = Object.freeze({
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
});

/** Entity-reference helpers — keep the string convention consistent everywhere. */
export const entityRef = {
  page: (slug) => `page:${slug}`,
  concept: (id) => `concept:${id}`,
  track: (id) => `track:${id}`,
  parse(ref) {
    if (typeof ref !== 'string' || !ref.includes(':')) return { kind: 'unknown', id: ref };
    const [kind, ...rest] = ref.split(':');
    return { kind, id: rest.join(':') };
  },
};

export default {
  RESONANCE_TYPES,
  RESONANCE_TYPE_KEYS,
  AUTHOR_TYPES,
  REVIEW_STATUSES,
  entityRef,
};
