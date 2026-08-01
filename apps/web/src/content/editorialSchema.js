/**
 * PRISMARA — PHASE IV.1: Canonical Editorial Content Schema
 * ----------------------------------------------------------------------
 * This file defines the single, reusable shape every editorial content
 * object must conform to. It does not render anything and does not talk
 * to PocketBase, i18next, or React — it is pure data-shape documentation
 * plus small shared constants, so the same schema can later be re-used by
 * a PocketBase collection, a JSON export, or an AI/RDF pipeline (Phase
 * IV.2+) without inventing a second shape.
 *
 * A field's value may be either:
 *   - a plain string/array (literal canonical content), or
 *   - an { i18nKey, prefix?, suffix? } reference, which means "resolve
 *     this field through the existing translations.js / LanguageContext
 *     at render time" — this is how the canonical layer reuses existing
 *     localized copy instead of duplicating or rewriting it.
 *
 * @typedef {Object} I18nRef
 * @property {string} i18nKey   - key into translations.js
 * @property {string} [prefix]  - optional literal prefix, e.g. "Prismara | "
 * @property {string} [suffix]  - optional literal suffix
 *
 * @typedef {Object} EditorialHeroImage
 * @property {string} url
 * @property {string} alt
 *
 * @typedef {Object} EditorialOpenGraph
 * @property {string} [image]
 * @property {string} [type]        - defaults to "website"
 *
 * @typedef {Object} EditorialTwitter
 * @property {string} [card]        - defaults to "summary_large_image"
 *
 * @typedef {Object} EditorialContentObject
 * @property {string} id                 - stable canonical identifier, e.g. "prismara:page/philosophy"
 * @property {string} slug               - lookup key used by useEditorialContent()
 * @property {string} path               - route path (must match App.jsx exactly)
 * @property {string} pageType           - matches SEOHead's KEYWORD_STRATEGIES keys
 * @property {string} schemaType         - Schema.org @type for this page (WebPage, AboutPage, Article, CollectionPage…)
 * @property {(string|I18nRef)} title
 * @property {(string|I18nRef)} [subtitle]
 * @property {(string|I18nRef)} [summary]        - used as SEO description when no explicit description is set
 * @property {(string|I18nRef|string[])} [body]  - canonical body content (literal only; large i18n-driven pages keep body in JSX/translations.js for now — see Future Extension Points)
 * @property {(string|I18nRef)} [breadcrumbName]
 * @property {string} [author]
 * @property {string} [publishedAt]      - ISO date
 * @property {string} [updatedAt]        - ISO date
 * @property {string} [language]         - default site language
 * @property {string[]} [translationLinks] - locale codes with a translated variant
 * @property {string[]} [tags]
 * @property {string[]} [categories]
 * @property {string[]} [relatedContent] - slugs of related editorial objects
 * @property {EditorialHeroImage} [heroImage]
 * @property {EditorialOpenGraph} [og]
 * @property {EditorialTwitter} [twitter]
 * @property {string} [keywords]
 *
 * ---- PHASE V: optional semantic extension fields (all optional; absence
 * is valid and simply yields no extra graph nodes/edges for that object) ----
 * @property {string} [semanticType]     - one of SEMANTIC_NODE_TYPES, defaults to EDITORIAL_PAGE
 * @property {string[]} [concepts]       - philosophy/science/art concept labels this page expresses
 * @property {string[]} [themes]         - cross-cutting theme labels (used for SHARES_THEME_WITH derivation)
 * @property {string[]} [relatedPages]   - explicit slugs (supplements/overrides relatedContent for graph purposes)
 * @property {string[]} [relatedTracks]  - unified_music_library track ids this page relates to
 * @property {string[]} [relatedProjects]- project slugs/ids this page relates to
 * @property {string[]} [references]     - free-text or URI references this page cites/points to
 * @property {string[]} [citations]      - external works cited
 * @property {{date: string, label: string}[]} [timeline] - dated milestones for timeline navigation
 * @property {string[]} [aliases]        - alternate labels/names for this entity
 */

export const EDITORIAL_SCHEMA_VERSION = '1.0.0';

/**
 * PHASE V — Semantic Knowledge Graph: controlled node-type vocabulary.
 * Every graph node's `type` must be one of these values.
 */
export const SEMANTIC_NODE_TYPES = {
  EDITORIAL_PAGE: 'EditorialPage',
  PHILOSOPHY_CONCEPT: 'PhilosophyConcept',
  MUSIC_TRACK: 'MusicTrack',
  PROJECT: 'Project',
  THEME: 'Theme',
  SYMBOL: 'Symbol',
  SCIENTIFIC_IDEA: 'ScientificIdea',
  ARTISTIC_MOVEMENT: 'ArtisticMovement',
  HISTORICAL_EVENT: 'HistoricalEvent',
  PERSON: 'Person',
  ORGANIZATION: 'Organization',
  PUBLICATION: 'Publication',
  COLLECTION: 'Collection',
  LANGUAGE: 'Language',
  MEDIA_OBJECT: 'MediaObject',
};

/**
 * PHASE V — controlled relationship vocabulary. Each value has one,
 * unambiguous semantic meaning; do not add near-duplicates. Note:
 * RESONATES_WITH is deliberately NOT included — it is interpretive
 * rather than canonical/deterministic and is reserved for a future
 * Phase VI "Resonance Engine" kept separate from this factual graph.
 */
export const RELATIONSHIP_TYPES = {
  REFERENCES: 'REFERENCES',
  RELATES_TO: 'RELATES_TO',
  EXPANDS: 'EXPANDS',
  PART_OF: 'PART_OF',
  BELONGS_TO: 'BELONGS_TO',
  INSPIRES: 'INSPIRES',
  INFLUENCES: 'INFLUENCES',
  CREATED_BY: 'CREATED_BY',
  WRITTEN_BY: 'WRITTEN_BY',
  CONNECTS_TO: 'CONNECTS_TO',
  DERIVED_FROM: 'DERIVED_FROM',
  PRECEDES: 'PRECEDES',
  SUCCEEDS: 'SUCCEEDS',
  MENTIONS: 'MENTIONS',
  SUPPORTS: 'SUPPORTS',
  CONTRADICTS: 'CONTRADICTS',
  ILLUSTRATES: 'ILLUSTRATES',
  CITES: 'CITES',
  SHARES_THEME_WITH: 'SHARES_THEME_WITH',
};

/** Schema.org @type values used across editorial pages. */
export const SCHEMA_ORG_TYPES = {
  WEBPAGE: 'WebPage',
  ABOUT_PAGE: 'AboutPage',
  ARTICLE: 'Article',
  COLLECTION_PAGE: 'CollectionPage',
};

/** Fields every canonical editorial object is expected to declare. */
export const REQUIRED_EDITORIAL_FIELDS = [
  'id',
  'slug',
  'path',
  'pageType',
  'schemaType',
  'title',
];

/** Fields every canonical editorial object SHOULD declare for full SEO/AI readiness. */
export const RECOMMENDED_EDITORIAL_FIELDS = [
  'summary',
  'breadcrumbName',
  'author',
  'publishedAt',
  'updatedAt',
  'language',
  'translationLinks',
  'tags',
  'categories',
  'relatedContent',
  'heroImage',
  'og',
  'twitter',
];
