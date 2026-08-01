/// <reference path="../pb_data/types.d.ts" />
/**
 * PRISMARA — PHASE VII: Resonance Engine
 * ----------------------------------------------------------------------
 * Storage for interpretive, human-curated (AI-assisted) relationships
 * between canonical entities. Fully independent of the Canonical
 * Editorial Layer and the Semantic Knowledge Graph — entities are
 * referenced by plain string identifiers (page slug, editorial concept
 * id, or unified_music_library record id), the same "join by string id"
 * convention already used by audio_play_events.track_id and
 * page_reading_events.page_slug. No editorial object is ever modified,
 * read-referenced via a relation, or otherwise coupled to this table.
 */
migrate(
  (app) => {
    let collection;
    try {
      collection = app.findCollectionByNameOrId('resonances');
    } catch (_) {
      collection = new Collection({
        type: 'base',
        name: 'resonances',
        // Public, read-only exploration: anyone can browse curated
        // resonance threads. Writing a resonance is a curation act,
        // reserved for admins (human-first, final authority principle).
        listRule: '',
        viewRule: '',
        createRule: "@request.auth.id != '' && @request.auth.role = 'admin'",
        updateRule: "@request.auth.id != '' && @request.auth.role = 'admin'",
        deleteRule: "@request.auth.id != '' && @request.auth.role = 'admin'",
        fields: [
          {
            name: 'source_entity',
            type: 'text',
            required: true,
            max: 300,
          },
          {
            name: 'target_entity',
            type: 'text',
            required: true,
            max: 300,
          },
          {
            name: 'resonance_type',
            type: 'select',
            required: true,
            maxSelect: 1,
            values: [
              'THEMATIC_RESONANCE',
              'SYMBOLIC_RESONANCE',
              'PHILOSOPHICAL_RESONANCE',
              'MUSICAL_RESONANCE',
              'HISTORICAL_RESONANCE',
              'EMOTIONAL_RESONANCE',
              'CULTURAL_RESONANCE',
              'SCIENTIFIC_RESONANCE',
              'ARTISTIC_RESONANCE',
              'PERSONAL_RESONANCE',
              'CONTRAST',
              'PARADOX',
              'COMPLEMENT',
              'EVOLUTION',
              'INSPIRATION',
            ],
          },
          {
            name: 'explanation',
            type: 'text',
            required: true,
            max: 2000,
          },
          {
            name: 'confidence_score',
            type: 'number',
            min: 0,
            max: 1,
          },
          {
            name: 'author_type',
            type: 'select',
            maxSelect: 1,
            values: ['human', 'ai'],
          },
          {
            name: 'author_label',
            type: 'text',
            max: 200,
          },
          {
            name: 'review_status',
            type: 'select',
            maxSelect: 1,
            values: ['pending', 'approved', 'rejected'],
          },
          {
            name: 'language',
            type: 'text',
            max: 10,
          },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [
          'CREATE INDEX idx_resonances_source ON resonances (source_entity)',
          'CREATE INDEX idx_resonances_target ON resonances (target_entity)',
          'CREATE INDEX idx_resonances_status ON resonances (review_status)',
        ],
      });
      app.save(collection);
    }
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId('resonances');
      app.delete(collection);
    } catch (e) {
      if (String(e.message).includes('no rows in result set')) {
        return;
      }
      throw e;
    }
  },
);
