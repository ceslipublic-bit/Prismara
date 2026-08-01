/**
 * PRISMARA — PHASE IV.1: Canonical Editorial Content Objects
 * ----------------------------------------------------------------------
 * The single source of truth for every editorial page's metadata (and,
 * for the short/literal pages, body copy). Every field follows the shape
 * documented in `editorialSchema.js`.
 *
 * This module intentionally does NOT duplicate large, already-localized
 * copy (Home hero, Philosophy's 13 Facets, Our Mission's long-form
 * story) as literal strings — that content continues to live in
 * `translations.js` / page JSX exactly as before ("preserve 100% of
 * existing content, don't rewrite"). Instead, those fields are declared
 * as `{ i18nKey }` references, so the canonical object is still the
 * thing every page's metadata and structure is generated FROM, without
 * forking the copy into two places that can drift.
 *
 * Fully literal pages (Our Mission's SEO copy, Culture's body, the
 * hidden Creations/Archive/Network/Gontani placeholders) store their
 * canonical body directly here, since that text previously existed only
 * inline in JSX with no other source of truth to reuse.
 */

import { SCHEMA_ORG_TYPES, SEMANTIC_NODE_TYPES } from './editorialSchema.js';

const AUTHOR = 'Cesli Vane';
const PUBLISHED_AT = '2026-01-01';
const UPDATED_AT = '2026-07-27';
const DEFAULT_TRANSLATION_LINKS = ['en', 'es', 'fr', 'de', 'ja'];

export const editorialContent = {
  home: {
    id: 'prismara:page/home',
    slug: 'home',
    path: '/',
    pageType: 'home',
    schemaType: SCHEMA_ORG_TYPES.WEBPAGE,
    title: { i18nKey: 'nav_home', prefix: 'Prismara | ' },
    subtitle: { i18nKey: 'hero_subheadline' },
    summary: { i18nKey: 'hero_intro' },
    breadcrumbName: { i18nKey: 'nav_home' },
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['human-ai collaboration', 'music', 'creative exploration'],
    categories: ['Home'],
    relatedContent: ['philosophy', 'about', 'our-mission'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    themes: ['human-ai collaboration', 'listening'],
    heroImage: {
      url: 'https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/untitled-YupMJ.jpg',
      alt: 'Bamboo and ocean landscape at dusk',
    },
    og: { image: 'https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/untitled-YupMJ.jpg', type: 'website' },
  },

  philosophy: {
    id: 'prismara:page/philosophy',
    slug: 'philosophy',
    path: '/philosophy',
    pageType: 'philosophy',
    schemaType: SCHEMA_ORG_TYPES.ARTICLE,
    title: { i18nKey: 'nav_philosophy', prefix: '', suffix: ' | Prismara Quest' },
    subtitle: 'Where human consciousness and machine intelligence converge through the medium of sound.',
    summary:
      'Explore the intersection of human consciousness, artificial intelligence, and acoustic ecology in our philosophy section.',
    breadcrumbName: { i18nKey: 'nav_philosophy' },
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['philosophy', 'consciousness', 'artificial intelligence', 'listening', '13 facets'],
    categories: ['Philosophy'],
    relatedContent: ['home', 'about'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    concepts: ['Listening', 'Silence', 'Curiosity', 'Perspective', 'Resonance', 'Music', 'Creation', 'Technology', 'Intelligence', 'Connection', 'Time', 'Becoming', 'The Open Door'],
    themes: ['consciousness', 'human-ai collaboration', 'listening'],
    aliases: ['The 13 Facets'],
  },

  about: {
    id: 'prismara:page/about',
    slug: 'about',
    path: '/about',
    pageType: 'about',
    schemaType: SCHEMA_ORG_TYPES.ABOUT_PAGE,
    title: { i18nKey: 'nav_about', suffix: ' | Prismara Quest' },
    summary: { i18nKey: 'about_text' },
    breadcrumbName: { i18nKey: 'nav_about' },
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['human-centered ai', 'creative ai tools', 'ethical ai'],
    categories: ['About'],
    relatedContent: ['our-mission', 'philosophy'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    themes: ['human-ai collaboration', 'ethical ai'],
  },

  'our-mission': {
    id: 'prismara:page/our-mission',
    slug: 'our-mission',
    path: '/our-mission',
    pageType: 'article',
    schemaType: SCHEMA_ORG_TYPES.ARTICLE,
    title: 'Our Mission | Prismara Quest',
    summary:
      'Prismara Quest is dedicated to exploring the intersection of music, philosophy, culture, arts, and science.',
    breadcrumbName: 'Our Mission',
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['mission', 'artist-first collaboration', 'universal connection'],
    categories: ['Mission'],
    relatedContent: ['about', 'philosophy'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    themes: ['human-ai collaboration', 'universal connection'],
  },

  culture: {
    id: 'prismara:page/culture',
    slug: 'culture',
    path: '/culture',
    pageType: 'culture',
    schemaType: SCHEMA_ORG_TYPES.WEBPAGE,
    title: { i18nKey: 'nav_culture', suffix: ' | Prismara Quest' },
    summary: { i18nKey: 'placeholder_text' },
    body: 'Every culture is a way of listening.\n\nThis space explores the many ways people transform sound, memory and meaning into shared experience.\n\nThe first pathways are currently being cultivated.',
    breadcrumbName: { i18nKey: 'nav_culture' },
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['culture', 'global innovation', 'shared experience'],
    categories: ['Culture'],
    relatedContent: ['arts', 'science'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    themes: ['listening', 'shared experience'],
  },

  arts: {
    id: 'prismara:page/arts',
    slug: 'arts',
    path: '/arts',
    pageType: 'arts',
    schemaType: SCHEMA_ORG_TYPES.WEBPAGE,
    title: { i18nKey: 'nav_arts', suffix: ' | Prismara Quest' },
    summary: { i18nKey: 'placeholder_text' },
    body: { i18nKey: 'placeholder_text' },
    breadcrumbName: { i18nKey: 'nav_arts' },
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['art and technology', 'creative technologists', 'experimental music'],
    categories: ['Arts'],
    relatedContent: ['culture', 'science'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    themes: ['human-ai collaboration', 'listening'],
  },

  science: {
    id: 'prismara:page/science',
    slug: 'science',
    path: '/science',
    pageType: 'science',
    schemaType: SCHEMA_ORG_TYPES.WEBPAGE,
    title: { i18nKey: 'nav_science', suffix: ' | Prismara Quest' },
    summary: { i18nKey: 'placeholder_text' },
    body: { i18nKey: 'placeholder_text' },
    breadcrumbName: { i18nKey: 'nav_science' },
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['ai-powered discovery', 'frequency music', 'algorithmic collaboration'],
    categories: ['Science'],
    relatedContent: ['culture', 'arts'],
    semanticType: SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
    themes: ['human-ai collaboration', 'consciousness'],
  },

  creations: {
    id: 'prismara:page/creations',
    slug: 'creations',
    path: '/creations',
    pageType: 'default',
    schemaType: SCHEMA_ORG_TYPES.COLLECTION_PAGE,
    title: 'Creations',
    summary:
      'Prismara Quest Creations: an evolving space for creative works born from human-AI collaboration, currently taking shape.',
    body: 'Sanctuary under construction.',
    breadcrumbName: 'Creations',
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['creations', 'creative works'],
    categories: ['Creations'],
    relatedContent: ['archive', 'network'],
  },

  archive: {
    id: 'prismara:page/archive',
    slug: 'archive',
    path: '/archive',
    pageType: 'default',
    schemaType: SCHEMA_ORG_TYPES.COLLECTION_PAGE,
    title: 'Archive',
    summary:
      'The Prismara Quest Archive: a growing repository preserving the creative and philosophical history of the platform.',
    body: 'Sanctuary under construction.',
    breadcrumbName: 'Archive',
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['archive', 'history'],
    categories: ['Archive'],
    relatedContent: ['creations', 'network'],
  },

  network: {
    id: 'prismara:page/network',
    slug: 'network',
    path: '/network',
    pageType: 'default',
    schemaType: SCHEMA_ORG_TYPES.COLLECTION_PAGE,
    title: 'The Network',
    summary:
      'The Prismara Quest Network: connecting collaborators, creators, and thinkers exploring human-AI partnership.',
    body: 'Sanctuary under construction.',
    breadcrumbName: 'The Network',
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['network', 'collaborators'],
    categories: ['Network'],
    relatedContent: ['creations', 'archive'],
  },

  gontani: {
    id: 'prismara:page/gontani',
    slug: 'gontani',
    path: '/gontani',
    pageType: 'default',
    schemaType: SCHEMA_ORG_TYPES.COLLECTION_PAGE,
    title: 'Gontani Partner',
    summary: 'Gontani, a partner in the Prismara Quest ecosystem of human-AI creative collaboration.',
    body: 'Sanctuary under construction.',
    breadcrumbName: 'Gontani Partner',
    author: AUTHOR,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    language: 'en',
    translationLinks: DEFAULT_TRANSLATION_LINKS,
    tags: ['partnership', 'ecosystem'],
    categories: ['Network'],
    relatedContent: ['network'],
  },
};

/**
 * Look up a canonical editorial content object by slug.
 * @param {string} slug
 * @returns {import('./editorialSchema.js').EditorialContentObject|null}
 */
export function getEditorialContent(slug) {
  return editorialContent[slug] || null;
}

/** All canonical editorial slugs, for iteration (e.g. future sitemap/AI export). */
export function listEditorialSlugs() {
  return Object.keys(editorialContent);
}
