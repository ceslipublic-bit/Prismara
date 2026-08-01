/**
 * PRISMARA — PHASE XII: Knowledge Experiences — Discovery Service
 * ----------------------------------------------------------------------
 * A new, purely derivative Knowledge Service. It introduces NO new source
 * of truth: every value returned here is computed on demand from the
 * existing Semantic Knowledge Graph (`graphBuilder.js`) and the existing
 * Knowledge Services (entityResolver, relationshipResolver, navigation,
 * taxonomy, timeline). Nothing here mutates canonical content, writes to
 * PocketBase, or calls AI. Stateless + deterministic, same conventions as
 * the rest of `src/knowledge/services/*`.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent } from '../../graphBuilder.js';
import { SEMANTIC_NODE_TYPES, RELATIONSHIP_TYPES } from '../../../content/editorialSchema.js';
import { resolveSlug, resolveLabel } from '../entityResolver/index.js';
import { getOutgoing, getIncoming, getNeighbours } from '../relationshipResolver/index.js';
import { getRelatedPages, getRelatedConcepts } from '../navigation/index.js';
import { getPrevious, getNext } from '../timeline/index.js';

/** Human-facing labels resolved for arbitrary node ids. */
function nodeLabel(node) {
  if (!node) return null;
  return resolveLabel(node) || node.slug || node.id;
}

function pageFromNode(node, editorialContentMap) {
  if (!node || !node.slug) return null;
  const content = editorialContentMap[node.slug];
  if (!content) return null;
  return { slug: node.slug, path: content.path, title: content.title, categories: content.categories || [] };
}

/**
 * Dynamic Context Panel: buckets every page's graph neighbours into named
 * knowledge categories. A bucket is omitted entirely when the graph has
 * no data for it yet (progressive enhancement — no manual curation, no
 * placeholder content).
 */
export function getContextPanel(slug, graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent) {
  const node = resolveSlug(slug, graph);
  if (!node) {
    return { philosophy: [], music: [], projects: [], articles: [], concepts: [] };
  }

  const relatedPageNodes = new Set(
    [
      ...getOutgoing(node.id, RELATIONSHIP_TYPES.RELATES_TO, graph),
      ...getIncoming(node.id, RELATIONSHIP_TYPES.RELATES_TO, graph),
      ...getOutgoing(node.id, RELATIONSHIP_TYPES.SHARES_THEME_WITH, graph),
      ...getIncoming(node.id, RELATIONSHIP_TYPES.SHARES_THEME_WITH, graph),
    ].map((r) => (r.source === node.id ? r.target : r.source))
  );

  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const relatedPages = Array.from(relatedPageNodes)
    .map((id) => byId.get(id))
    .filter((n) => n && n.type === SEMANTIC_NODE_TYPES.EDITORIAL_PAGE)
    .map((n) => pageFromNode(n, editorialContentMap))
    .filter(Boolean);

  const philosophy = relatedPages.filter((p) => p.categories.includes('Philosophy'));
  const projects = relatedPages.filter((p) => ['Creations', 'Archive', 'Network'].some((c) => p.categories.includes(c)));
  const articles = relatedPages.filter((p) => !philosophy.includes(p) && !projects.includes(p));

  const musicNodes = [...getOutgoing(node.id, null, graph), ...getIncoming(node.id, null, graph)]
    .map((r) => byId.get(r.source === node.id ? r.target : r.source))
    .filter((n) => n && n.type === SEMANTIC_NODE_TYPES.MUSIC_TRACK)
    .map((n) => ({ id: n.id, label: nodeLabel(n) }));

  const concepts = getRelatedConcepts(slug, graph);

  return {
    philosophy: dedupeBySlug(philosophy),
    music: musicNodes,
    projects: dedupeBySlug(projects),
    articles: dedupeBySlug(articles),
    concepts,
  };
}

function dedupeBySlug(pages) {
  const seen = new Set();
  return pages.filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });
}

/**
 * Knowledge Journey: a deterministic, graph-driven traversal of connected
 * editorial pages, starting from `startSlug`. Prefers RELATES_TO edges,
 * falls back to SHARES_THEME_WITH, and never revisits a page — a "read
 * next along a thread of meaning" path rather than a fixed menu order.
 */
export function getKnowledgeJourney(startSlug = 'home', graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent, maxLength = 7) {
  const startNode = resolveSlug(startSlug, graph);
  if (!startNode) return [];

  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const visited = new Set([startNode.id]);
  const journey = [pageFromNode(startNode, editorialContentMap)].filter(Boolean);

  let current = startNode;
  while (journey.length < maxLength) {
    const candidates = [
      ...getOutgoing(current.id, RELATIONSHIP_TYPES.RELATES_TO, graph).map((r) => r.target),
      ...getOutgoing(current.id, RELATIONSHIP_TYPES.SHARES_THEME_WITH, graph).map((r) => r.target),
      ...getIncoming(current.id, RELATIONSHIP_TYPES.SHARES_THEME_WITH, graph).map((r) => r.source),
    ]
      .map((id) => byId.get(id))
      .filter((n) => n && n.type === SEMANTIC_NODE_TYPES.EDITORIAL_PAGE && !visited.has(n.id));

    if (candidates.length === 0) break;
    const next = candidates[0];
    visited.add(next.id);
    const page = pageFromNode(next, editorialContentMap);
    if (page) journey.push(page);
    current = next;
  }

  return journey;
}

/**
 * Knowledge Discovery: graph-driven exploration entry points for a page —
 * "related ideas", "foundational concepts", "neighboring concepts", and
 * "evolution path" (chronological previous/next), each resolved purely
 * from the graph/timeline services, never manually curated.
 */
export function getExplorationPaths(slug, graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent) {
  const node = resolveSlug(slug, graph);

  const relatedIdeas = getRelatedPages(slug, graph, editorialContentMap).map((c) => ({
    slug: c.slug,
    path: c.path,
    title: c.title,
  }));

  const foundationalConcepts = node ? getRelatedConcepts(slug, graph) : [];

  const neighboringConcepts = node
    ? getNeighbours(node.id, graph)
      .map((id) => graph.nodes.find((n) => n.id === id))
      .filter((n) => n && (n.type === SEMANTIC_NODE_TYPES.PHILOSOPHY_CONCEPT || n.type === SEMANTIC_NODE_TYPES.THEME))
      .map((n) => ({ id: n.id, label: nodeLabel(n), type: n.type }))
    : [];

  const previous = getPrevious(slug, editorialContentMap);
  const next = getNext(slug, editorialContentMap);

  return {
    relatedIdeas,
    foundationalConcepts,
    neighboringConcepts,
    evolutionPath: { previous, next },
  };
}

/**
 * Full graph payload shaped for a visual explorer: every node with a
 * display label + type, every relationship as a source/target/type edge.
 * Pure read of the existing graph — no new nodes, no client-side
 * inference of relationships beyond what `graphBuilder.js` derived.
 */
export function getGraphForVisualization(graph = getDefaultGraph()) {
  return {
    nodes: graph.nodes.map((n) => ({
      id: n.id,
      label: nodeLabel(n),
      type: n.type,
      slug: n.slug || null,
      path: n.path || null,
    })),
    edges: graph.relationships.map((r) => ({ id: r.id, source: r.source, target: r.target, type: r.type })),
  };
}

export default {
  getContextPanel,
  getKnowledgeJourney,
  getExplorationPaths,
  getGraphForVisualization,
};
