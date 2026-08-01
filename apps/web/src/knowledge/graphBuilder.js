/**
 * PRISMARA — PHASE VI: Knowledge Services Layer — Graph Builder
 * ----------------------------------------------------------------------
 * Pure, deterministic derivation of the Semantic Knowledge Graph (nodes +
 * typed relationships) from the Canonical Editorial Layer ONLY.
 *
 * This module is the single source of truth for graph construction. It is
 * imported by:
 *   - `apps/web/scripts/generate-graph.mjs` (build-time static file output)
 *   - `apps/web/src/knowledge/services/*` (in-memory service consumers)
 *
 * Constraints (Phase VI architectural principles):
 *   - Stateless: exported functions take input, return output, no module
 *     -level mutable state survives across calls.
 *   - Deterministic: no randomness, no wall-clock timestamps in generated
 *     ids, sorted output ordering.
 *   - Independent: no React, no PocketBase, no browser APIs, no Node-only
 *     APIs (no `fs`/`path`) — safe to import from a Vite browser bundle,
 *     a Node build script, an Express route, or a future CLI tool.
 */
import { editorialContent as defaultEditorialContent } from '../content/editorialContent.js';
import { SEMANTIC_NODE_TYPES, RELATIONSHIP_TYPES } from '../content/editorialSchema.js';

export const SITE_ORIGIN = 'https://prismara.quest';
export const ORG_ID = 'organization:prismara-quest';
export const PERSON_ID = 'person:cesli-vane';

export function slugifyLabel(label) {
  return String(label)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function resolveLiteral(field) {
  if (field == null) return null;
  if (typeof field === 'string') return field;
  if (typeof field === 'object' && !Array.isArray(field) && field.i18nKey) {
    return field.i18nKey;
  }
  return null;
}

/**
 * Build the full Semantic Knowledge Graph from a canonical editorial
 * content map. Given the same `editorialContentMap`, always returns a
 * structurally identical (deep-equal) graph.
 *
 * @param {Record<string, object>} [editorialContentMap]
 * @returns {{ version: string, contentVersion: string|null, nodes: object[], relationships: object[] }}
 */
export function buildGraph(editorialContentMap = defaultEditorialContent) {
  const nodesById = new Map();
  const relationships = [];

  function upsertNode(node) {
    const existing = nodesById.get(node.id);
    if (existing) {
      existing.aliases = Array.from(new Set([...(existing.aliases || []), ...(node.aliases || [])])).sort();
      existing.references = Array.from(new Set([...(existing.references || []), ...(node.references || [])])).sort();
      return existing;
    }
    nodesById.set(node.id, node);
    return node;
  }

  function addRelationship(type, sourceId, targetId, extra = {}) {
    if (!sourceId || !targetId || sourceId === targetId) return;
    relationships.push({
      id: `rel:${type}:${sourceId}->${targetId}`,
      type,
      source: sourceId,
      target: targetId,
      ...extra,
    });
  }

  upsertNode({
    id: ORG_ID,
    uri: `${SITE_ORIGIN}/#organization`,
    type: SEMANTIC_NODE_TYPES.ORGANIZATION,
    labels: { en: 'Prismara Quest' },
    aliases: [],
    references: [],
    createdAt: '2026-01-01',
    updatedAt: '2026-07-27',
  });

  upsertNode({
    id: PERSON_ID,
    uri: `${SITE_ORIGIN}/#person-cesli-vane`,
    type: SEMANTIC_NODE_TYPES.PERSON,
    labels: { en: 'Cesli Vane' },
    aliases: [],
    references: [],
    createdAt: '2026-01-01',
    updatedAt: '2026-07-27',
  });

  const slugs = Object.keys(editorialContentMap).sort();

  for (const slug of slugs) {
    const content = editorialContentMap[slug];
    const pageNodeId = `page:${slug}`;
    const label = resolveLiteral(content.title) || slug;

    upsertNode({
      id: pageNodeId,
      uri: `${SITE_ORIGIN}${content.path}#webpage`,
      type: content.semanticType || SEMANTIC_NODE_TYPES.EDITORIAL_PAGE,
      labels: { [content.language || 'en']: label },
      aliases: content.aliases || [],
      references: content.references || [],
      slug,
      path: content.path,
      schemaType: content.schemaType,
      categories: content.categories || [],
      tags: content.tags || [],
      language: content.language || 'en',
      translationLinks: content.translationLinks || [],
      createdAt: content.publishedAt || null,
      updatedAt: content.updatedAt || null,
    });

    if (content.author) {
      addRelationship(RELATIONSHIP_TYPES.WRITTEN_BY, pageNodeId, PERSON_ID);
    }
    addRelationship(RELATIONSHIP_TYPES.BELONGS_TO, pageNodeId, ORG_ID);

    const relatedSlugs = Array.from(
      new Set([...(content.relatedContent || []), ...(content.relatedPages || [])])
    );
    for (const relatedSlug of relatedSlugs) {
      if (editorialContentMap[relatedSlug]) {
        addRelationship(RELATIONSHIP_TYPES.RELATES_TO, pageNodeId, `page:${relatedSlug}`);
      }
    }

    for (const theme of content.themes || []) {
      const themeId = `theme:${slugifyLabel(theme)}`;
      upsertNode({
        id: themeId,
        uri: `${SITE_ORIGIN}/graph/theme/${slugifyLabel(theme)}`,
        type: SEMANTIC_NODE_TYPES.THEME,
        labels: { en: theme },
        aliases: [],
        references: [],
        createdAt: null,
        updatedAt: null,
      });
      addRelationship(RELATIONSHIP_TYPES.MENTIONS, pageNodeId, themeId);
    }

    for (const concept of content.concepts || []) {
      const conceptId = `concept:${slugifyLabel(concept)}`;
      upsertNode({
        id: conceptId,
        uri: `${SITE_ORIGIN}/graph/concept/${slugifyLabel(concept)}`,
        type: SEMANTIC_NODE_TYPES.PHILOSOPHY_CONCEPT,
        labels: { en: concept },
        aliases: [],
        references: [],
        createdAt: null,
        updatedAt: null,
      });
      addRelationship(RELATIONSHIP_TYPES.ILLUSTRATES, pageNodeId, conceptId);
    }

    for (const citation of content.citations || []) {
      const citationId = `publication:${slugifyLabel(citation)}`;
      upsertNode({
        id: citationId,
        uri: `${SITE_ORIGIN}/graph/publication/${slugifyLabel(citation)}`,
        type: SEMANTIC_NODE_TYPES.PUBLICATION,
        labels: { en: citation },
        aliases: [],
        references: [],
        createdAt: null,
        updatedAt: null,
      });
      addRelationship(RELATIONSHIP_TYPES.CITES, pageNodeId, citationId);
    }
  }

  // SHARES_THEME_WITH: derived symmetric-once edges between pages sharing a theme.
  const themeToPages = new Map();
  for (const slug of slugs) {
    const content = editorialContentMap[slug];
    for (const theme of content.themes || []) {
      const key = slugifyLabel(theme);
      if (!themeToPages.has(key)) themeToPages.set(key, []);
      themeToPages.get(key).push(slug);
    }
  }
  for (const [, pageSlugs] of themeToPages) {
    const unique = Array.from(new Set(pageSlugs)).sort();
    for (let i = 0; i < unique.length; i += 1) {
      for (let j = i + 1; j < unique.length; j += 1) {
        addRelationship(RELATIONSHIP_TYPES.SHARES_THEME_WITH, `page:${unique[i]}`, `page:${unique[j]}`);
      }
    }
  }

  const nodes = Array.from(nodesById.values()).sort((a, b) => a.id.localeCompare(b.id));
  const sortedRelationships = relationships.slice().sort((a, b) => a.id.localeCompare(b.id));

  const contentVersion =
    slugs
      .map((slug) => editorialContentMap[slug].updatedAt || '')
      .filter(Boolean)
      .sort()
      .pop() || null;

  return {
    version: '1.0.0',
    contentVersion,
    nodeCount: nodes.length,
    relationshipCount: sortedRelationships.length,
    nodes,
    relationships: sortedRelationships,
  };
}

let cachedGraph = null;
/**
 * Memoized default graph built from the live canonical editorial content.
 * Every Knowledge Service defaults to this when no explicit graph is
 * passed in, so callers never have to rebuild the graph themselves.
 */
export function getDefaultGraph() {
  if (!cachedGraph) cachedGraph = buildGraph(defaultEditorialContent);
  return cachedGraph;
}

export { defaultEditorialContent as editorialContent };
