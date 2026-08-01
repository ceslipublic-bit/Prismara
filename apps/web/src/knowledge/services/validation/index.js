/**
 * Knowledge Services Layer — Service 9: Validation Service
 * Deterministic structural checks over canonical content + the semantic
 * graph. No heuristics, no AI — every check is a fixed, explainable rule.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent } from '../../graphBuilder.js';
import { RELATIONSHIP_TYPES, REQUIRED_EDITORIAL_FIELDS } from '../../../content/editorialSchema.js';

/** Every relationship must point at node ids that actually exist in the graph. */
export function validateRelationships(graph = getDefaultGraph()) {
  const errors = [];
  const nodeIds = new Set(graph.nodes.map((n) => n.id));
  const seenRelIds = new Set();
  for (const rel of graph.relationships) {
    if (!Object.values(RELATIONSHIP_TYPES).includes(rel.type)) {
      errors.push({ code: 'INVALID_RELATIONSHIP_TYPE', relationship: rel.id, detail: rel.type });
    }
    if (!nodeIds.has(rel.source)) {
      errors.push({ code: 'BROKEN_REFERENCE', relationship: rel.id, detail: `missing source ${rel.source}` });
    }
    if (!nodeIds.has(rel.target)) {
      errors.push({ code: 'BROKEN_REFERENCE', relationship: rel.id, detail: `missing target ${rel.target}` });
    }
    if (rel.source === rel.target) {
      errors.push({ code: 'SELF_LOOP', relationship: rel.id });
    }
    if (seenRelIds.has(rel.id)) {
      errors.push({ code: 'DUPLICATE_RELATIONSHIP', relationship: rel.id });
    }
    seenRelIds.add(rel.id);
  }
  return { valid: errors.length === 0, errors };
}

/** Every canonical editorial object must declare the required fields and a unique id/slug/path. */
export function validateEntities(editorialContentMap = defaultEditorialContent) {
  const errors = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenPaths = new Set();
  for (const [slug, content] of Object.entries(editorialContentMap)) {
    for (const field of REQUIRED_EDITORIAL_FIELDS) {
      if (content[field] == null || content[field] === '') {
        errors.push({ code: 'MISSING_REQUIRED_FIELD', slug, detail: field });
      }
    }
    if (content.id && seenIds.has(content.id)) errors.push({ code: 'DUPLICATE_ID', slug, detail: content.id });
    if (content.id) seenIds.add(content.id);
    if (seenSlugs.has(slug)) errors.push({ code: 'DUPLICATE_SLUG', slug });
    seenSlugs.add(slug);
    if (content.path && seenPaths.has(content.path)) errors.push({ code: 'DUPLICATE_PATH', slug, detail: content.path });
    if (content.path) seenPaths.add(content.path);
    for (const relatedSlug of content.relatedContent || []) {
      if (!editorialContentMap[relatedSlug]) {
        errors.push({ code: 'BROKEN_REFERENCE', slug, detail: `relatedContent -> ${relatedSlug}` });
      }
    }
  }
  return { valid: errors.length === 0, errors };
}

/** Every page should declare a language and at least one translation link (soft/informational check). */
export function validateLocalization(editorialContentMap = defaultEditorialContent) {
  const errors = [];
  for (const [slug, content] of Object.entries(editorialContentMap)) {
    if (!content.language) errors.push({ code: 'MISSING_LANGUAGE', slug });
    if (!content.translationLinks || content.translationLinks.length === 0) {
      errors.push({ code: 'MISSING_TRANSLATION_LINKS', slug });
    }
  }
  return { valid: errors.length === 0, errors };
}

/** Nodes with zero incoming and zero outgoing relationships — orphaned in the graph. */
function findOrphanNodes(graph) {
  const connected = new Set();
  for (const r of graph.relationships) {
    connected.add(r.source);
    connected.add(r.target);
  }
  return graph.nodes.filter((n) => !connected.has(n.id));
}

/** Full graph consistency check: broken references, duplicate ids, orphan nodes. */
export function validateGraph(graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent) {
  const relResult = validateRelationships(graph);
  const entityResult = validateEntities(editorialContentMap);
  const orphans = findOrphanNodes(graph).map((n) => ({ code: 'ORPHAN_NODE', detail: n.id }));

  const errors = [...relResult.errors, ...entityResult.errors, ...orphans];
  const brokenReferences = errors.filter((e) => e.code === 'BROKEN_REFERENCE');

  return {
    valid: errors.length === 0,
    hasBrokenReferences: brokenReferences.length > 0,
    errors,
    summary: {
      nodeCount: graph.nodeCount ?? graph.nodes.length,
      relationshipCount: graph.relationshipCount ?? graph.relationships.length,
      errorCount: errors.length,
      brokenReferenceCount: brokenReferences.length,
      orphanNodeCount: orphans.length,
    },
  };
}

export default { validateGraph, validateEntities, validateRelationships, validateLocalization };
