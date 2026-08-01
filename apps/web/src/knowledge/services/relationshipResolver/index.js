/**
 * Knowledge Services Layer — Service 2: Relationship Resolver
 * Stateless graph traversal over the Semantic Knowledge Graph.
 */
import { getDefaultGraph } from '../../graphBuilder.js';

/** Relationships where `nodeId` is the source, optionally filtered by type. */
export function getOutgoing(nodeId, type = null, graph = getDefaultGraph()) {
  return graph.relationships.filter((r) => r.source === nodeId && (!type || r.type === type));
}

/** Relationships where `nodeId` is the target, optionally filtered by type. */
export function getIncoming(nodeId, type = null, graph = getDefaultGraph()) {
  return graph.relationships.filter((r) => r.target === nodeId && (!type || r.type === type));
}

/** Node objects connected to `nodeId` in either direction, optionally filtered by relationship type. */
export function getRelated(nodeId, type = null, graph = getDefaultGraph()) {
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const ids = new Set();
  for (const r of getOutgoing(nodeId, type, graph)) ids.add(r.target);
  for (const r of getIncoming(nodeId, type, graph)) ids.add(r.source);
  return Array.from(ids)
    .map((id) => byId.get(id))
    .filter(Boolean);
}

/** Unique neighbour node ids connected to `nodeId` (either direction, any relationship type). */
export function getNeighbours(nodeId, graph = getDefaultGraph()) {
  const ids = new Set();
  for (const r of graph.relationships) {
    if (r.source === nodeId) ids.add(r.target);
    if (r.target === nodeId) ids.add(r.source);
  }
  return Array.from(ids).sort();
}

export default { getOutgoing, getIncoming, getRelated, getNeighbours };
