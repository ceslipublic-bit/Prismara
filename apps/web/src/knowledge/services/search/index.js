/**
 * Knowledge Services Layer — Service 10: Search Foundation
 * Deterministic keyword/concept/taxonomy/relationship index preparation.
 * No AI, no embeddings, no vector databases — pure token matching.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent } from '../../graphBuilder.js';
import { SEMANTIC_NODE_TYPES } from '../../../content/editorialSchema.js';
import { resolveLabel } from '../entityResolver/index.js';

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function literalText(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'object' && field.i18nKey) return field.i18nKey;
  return '';
}

/** Keyword -> sorted slugs, built from title/summary/tags/categories/themes/concepts. */
export function buildKeywordIndex(editorialContentMap = defaultEditorialContent) {
  const index = {};
  for (const [slug, content] of Object.entries(editorialContentMap)) {
    const haystack = [
      literalText(content.title),
      literalText(content.summary),
      ...(content.tags || []),
      ...(content.categories || []),
      ...(content.themes || []),
      ...(content.concepts || []),
    ].join(' ');
    for (const token of new Set(tokenize(haystack))) {
      if (!index[token]) index[token] = [];
      if (!index[token].includes(slug)) index[token].push(slug);
    }
  }
  for (const token of Object.keys(index)) index[token].sort();
  return index;
}

/** Concept label -> node id, from the semantic graph. */
export function buildConceptIndex(graph = getDefaultGraph()) {
  const index = {};
  for (const node of graph.nodes) {
    if (node.type === SEMANTIC_NODE_TYPES.PHILOSOPHY_CONCEPT) {
      index[resolveLabel(node)] = node.id;
    }
  }
  return index;
}

/** Taxonomy label (theme/category) -> node id or slug list. */
export function buildTaxonomyIndex(graph = getDefaultGraph()) {
  const index = {};
  for (const node of graph.nodes) {
    if (node.type === SEMANTIC_NODE_TYPES.THEME) {
      index[resolveLabel(node)] = node.id;
    }
  }
  return index;
}

/** Relationship type -> list of { source, target }. */
export function buildRelationshipIndex(graph = getDefaultGraph()) {
  const index = {};
  for (const rel of graph.relationships) {
    if (!index[rel.type]) index[rel.type] = [];
    index[rel.type].push({ source: rel.source, target: rel.target });
  }
  return index;
}

/**
 * Deterministic keyword search over canonical content. Ranking is a
 * fixed token-overlap count — no randomness, no learning.
 */
export function search(query, editorialContentMap = defaultEditorialContent) {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const keywordIndex = buildKeywordIndex(editorialContentMap);
  const scores = new Map();
  for (const token of tokens) {
    for (const slug of keywordIndex[token] || []) {
      scores.set(slug, (scores.get(slug) || 0) + 1);
    }
  }
  return Array.from(scores.entries())
    .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]))
    .map(([slug, score]) => ({ slug, score, content: editorialContentMap[slug] }));
}

/** Find an editorial page node/content by slug or id. */
export function findEntity(idOrSlug, editorialContentMap = defaultEditorialContent) {
  return editorialContentMap[idOrSlug] || null;
}

/** Find a PhilosophyConcept node by exact (case-insensitive) label. */
export function findConcept(label, graph = getDefaultGraph()) {
  const needle = String(label).toLowerCase();
  return (
    graph.nodes.find(
      (n) => n.type === SEMANTIC_NODE_TYPES.PHILOSOPHY_CONCEPT && resolveLabel(n)?.toLowerCase() === needle
    ) || null
  );
}

/** Find a Theme node by exact (case-insensitive) label. */
export function findTheme(label, graph = getDefaultGraph()) {
  const needle = String(label).toLowerCase();
  return (
    graph.nodes.find((n) => n.type === SEMANTIC_NODE_TYPES.THEME && resolveLabel(n)?.toLowerCase() === needle) || null
  );
}

export default {
  search,
  findEntity,
  findConcept,
  findTheme,
  buildKeywordIndex,
  buildConceptIndex,
  buildTaxonomyIndex,
  buildRelationshipIndex,
};
