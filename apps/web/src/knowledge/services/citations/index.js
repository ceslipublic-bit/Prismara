/**
 * Knowledge Services Layer — Service 4: Citation Service
 * Deterministic canonical citation formatting + reference/backlink lookup.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent, SITE_ORIGIN } from '../../graphBuilder.js';
import { RELATIONSHIP_TYPES } from '../../../content/editorialSchema.js';
import { resolveSlug } from '../entityResolver/index.js';
import { getIncoming } from '../relationshipResolver/index.js';

function yearOf(isoDate) {
  return isoDate ? String(isoDate).slice(0, 4) : 'n.d.';
}

/** A single canonical citation string for a page: "Author (Year). Title. URL". */
export function getCitation(slug, editorialContentMap = defaultEditorialContent) {
  const content = editorialContentMap[slug];
  if (!content) return null;
  const title = typeof content.title === 'string' ? content.title : content.slug;
  const author = content.author || 'Prismara Quest';
  const year = yearOf(content.publishedAt);
  const url = `${SITE_ORIGIN}${content.path}`;
  return {
    id: content.id,
    text: `${author} (${year}). ${title}. ${url}`,
    author,
    year,
    title,
    url,
  };
}

/** Free-text/URI references declared on a canonical page (references + citations fields). */
export function getReferences(slug, editorialContentMap = defaultEditorialContent) {
  const content = editorialContentMap[slug];
  if (!content) return [];
  return [...(content.references || []), ...(content.citations || [])];
}

/** Other entities that reference/mention/cite this node (incoming REFERENCES/MENTIONS/CITES edges). */
export function getBacklinks(nodeId, graph = getDefaultGraph()) {
  const relevantTypes = [RELATIONSHIP_TYPES.REFERENCES, RELATIONSHIP_TYPES.MENTIONS, RELATIONSHIP_TYPES.CITES];
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  return relevantTypes
    .flatMap((type) => getIncoming(nodeId, type, graph))
    .map((r) => byId.get(r.source))
    .filter(Boolean);
}

/** Convenience: backlinks for a page by slug rather than raw node id. */
export function getBacklinksForSlug(slug, graph = getDefaultGraph()) {
  const node = resolveSlug(slug, graph);
  if (!node) return [];
  return getBacklinks(node.id, graph);
}

export default { getCitation, getReferences, getBacklinks, getBacklinksForSlug };
