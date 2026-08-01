/**
 * Knowledge Services Layer — Service 1: Entity Resolver
 * Stateless, deterministic lookups over canonical entities/nodes.
 * No React, no PocketBase, no browser APIs.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent } from '../../graphBuilder.js';

/** Resolve a node by its canonical id (e.g. "page:philosophy") or fall back to slug lookup. */
export function resolveEntity(idOrSlug, graph = getDefaultGraph()) {
  if (!idOrSlug) return null;
  const byId = graph.nodes.find((n) => n.id === idOrSlug);
  if (byId) return byId;
  return resolveSlug(idOrSlug, graph);
}

/** Resolve an editorial page node by its slug (e.g. "philosophy"). */
export function resolveSlug(slug, graph = getDefaultGraph()) {
  if (!slug) return null;
  return graph.nodes.find((n) => n.slug === slug) || null;
}

/** Resolve a node by an alternate label registered in its `aliases`. Case-insensitive. */
export function resolveAlias(alias, graph = getDefaultGraph()) {
  if (!alias) return null;
  const needle = String(alias).trim().toLowerCase();
  return (
    graph.nodes.find((n) => (n.aliases || []).some((a) => String(a).toLowerCase() === needle)) || null
  );
}

/** Resolve a multilingual label for a node ("en"/"es"/... falling back to first available). */
export function resolveLabel(node, lang = 'en') {
  if (!node || !node.labels) return null;
  return node.labels[lang] || Object.values(node.labels)[0] || null;
}

/** Resolve a node by its canonical URI (e.g. "https://prismara.quest/philosophy#webpage"). */
export function resolveURI(uri, graph = getDefaultGraph()) {
  if (!uri) return null;
  return graph.nodes.find((n) => n.uri === uri) || null;
}

/** Resolve the raw canonical editorial content object backing a page node's slug. */
export function resolveEditorialContent(slug, editorialContentMap = defaultEditorialContent) {
  return editorialContentMap[slug] || null;
}

export default {
  resolveEntity,
  resolveSlug,
  resolveAlias,
  resolveLabel,
  resolveURI,
  resolveEditorialContent,
};
