/**
 * Knowledge Services Layer — Service 3: Navigation Service
 * Derives breadcrumbs, related pages/concepts, and collections purely
 * from canonical content + the semantic graph. No presentation logic.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent } from '../../graphBuilder.js';
import { RELATIONSHIP_TYPES } from '../../../content/editorialSchema.js';
import { resolveSlug, resolveLabel } from '../entityResolver/index.js';
import { getOutgoing } from '../relationshipResolver/index.js';

/** Home -> Category -> Page breadcrumb trail derived from canonical `categories` + `path`. */
export function getBreadcrumbs(slug, editorialContentMap = defaultEditorialContent) {
  const content = editorialContentMap[slug];
  if (!content) return [];
  const trail = [{ label: 'Home', path: '/' }];
  const category = (content.categories || [])[0];
  if (category && slug !== 'home') {
    trail.push({ label: category, path: null });
  }
  if (slug !== 'home') {
    trail.push({ label: content.breadcrumbName || content.title || slug, path: content.path });
  }
  return trail;
}

/** Canonical content objects related to `slug` via RELATES_TO edges in the graph. */
export function getRelatedPages(slug, graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent) {
  const node = resolveSlug(slug, graph);
  if (!node) return [];
  return getOutgoing(node.id, RELATIONSHIP_TYPES.RELATES_TO, graph)
    .map((r) => graph.nodes.find((n) => n.id === r.target))
    .filter((n) => n && n.slug)
    .map((n) => editorialContentMap[n.slug])
    .filter(Boolean);
}

/** Related PhilosophyConcept nodes for a page (ILLUSTRATES edges). */
export function getRelatedConcepts(slug, graph = getDefaultGraph()) {
  const node = resolveSlug(slug, graph);
  if (!node) return [];
  return getOutgoing(node.id, RELATIONSHIP_TYPES.ILLUSTRATES, graph)
    .map((r) => graph.nodes.find((n) => n.id === r.target))
    .filter(Boolean)
    .map((n) => ({ id: n.id, label: resolveLabel(n) }));
}

/** Editorial pages grouped by their declared `categories` — a deterministic "collection" view. */
export function getCollections(editorialContentMap = defaultEditorialContent) {
  const collections = {};
  for (const [slug, content] of Object.entries(editorialContentMap)) {
    for (const category of content.categories || ['Uncategorized']) {
      if (!collections[category]) collections[category] = [];
      collections[category].push(slug);
    }
  }
  for (const category of Object.keys(collections)) collections[category].sort();
  return collections;
}

/** Aggregate navigation payload for a single page: everything a template needs, nothing it renders. */
export function getNavigation(slug, graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent) {
  return {
    breadcrumbs: getBreadcrumbs(slug, editorialContentMap),
    relatedPages: getRelatedPages(slug, graph, editorialContentMap),
    relatedConcepts: getRelatedConcepts(slug, graph),
    collections: getCollections(editorialContentMap),
  };
}

export default { getNavigation, getRelatedPages, getBreadcrumbs, getCollections, getRelatedConcepts };
