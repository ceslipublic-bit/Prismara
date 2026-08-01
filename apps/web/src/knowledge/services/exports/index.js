/**
 * Knowledge Services Layer — Service 8: Export Service
 * Deterministic serialization of the graph/canonical content into
 * consumable formats. No file I/O here — callers (build scripts, API
 * routes) decide where the returned string/object goes.
 */
import { getDefaultGraph, editorialContent as defaultEditorialContent } from '../../graphBuilder.js';
import { SEMANTIC_NODE_TYPES, RELATIONSHIP_TYPES } from '../../../content/editorialSchema.js';

/** Full graph as a JSON string. */
export function exportJSON(graph = getDefaultGraph()) {
  return JSON.stringify(graph, null, 2);
}

/** Full graph as newline-delimited JSON (one node/relationship per line). */
export function exportNDJSON(graph = getDefaultGraph()) {
  const lines = [
    ...graph.nodes.map((n) => JSON.stringify({ record: 'node', ...n })),
    ...graph.relationships.map((r) => JSON.stringify({ record: 'relationship', ...r })),
  ];
  return lines.join('\n') + '\n';
}

/** Flat node table as CSV (relationships are inherently non-tabular for one sheet). */
export function exportCSV(graph = getDefaultGraph()) {
  const header = ['id', 'type', 'uri', 'label', 'slug', 'path'];
  const lines = [header.join(',')];
  for (const n of graph.nodes) {
    const label = Object.values(n.labels || {})[0] || '';
    const cells = [n.id, n.type, n.uri, label, n.slug || '', n.path || ''].map((c) => {
      const s = String(c ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    });
    lines.push(cells.join(','));
  }
  return lines.join('\n');
}

const TYPE_MAP = {
  [SEMANTIC_NODE_TYPES.EDITORIAL_PAGE]: 'WebPage',
  [SEMANTIC_NODE_TYPES.PERSON]: 'Person',
  [SEMANTIC_NODE_TYPES.ORGANIZATION]: 'Organization',
  [SEMANTIC_NODE_TYPES.THEME]: 'skos:Concept',
  [SEMANTIC_NODE_TYPES.PHILOSOPHY_CONCEPT]: 'skos:Concept',
  [SEMANTIC_NODE_TYPES.PUBLICATION]: 'CreativeWork',
  [SEMANTIC_NODE_TYPES.MUSIC_TRACK]: 'MusicRecording',
  [SEMANTIC_NODE_TYPES.PROJECT]: 'CreativeWork',
  [SEMANTIC_NODE_TYPES.COLLECTION]: 'Collection',
  [SEMANTIC_NODE_TYPES.MEDIA_OBJECT]: 'MediaObject',
  [SEMANTIC_NODE_TYPES.SCIENTIFIC_IDEA]: 'skos:Concept',
  [SEMANTIC_NODE_TYPES.ARTISTIC_MOVEMENT]: 'skos:Concept',
  [SEMANTIC_NODE_TYPES.HISTORICAL_EVENT]: 'Event',
  [SEMANTIC_NODE_TYPES.SYMBOL]: 'skos:Concept',
  [SEMANTIC_NODE_TYPES.LANGUAGE]: 'Language',
};

const REL_PREDICATE = {
  [RELATIONSHIP_TYPES.WRITTEN_BY]: 'author',
  [RELATIONSHIP_TYPES.BELONGS_TO]: 'isPartOf',
  [RELATIONSHIP_TYPES.RELATES_TO]: 'dct:relation',
  [RELATIONSHIP_TYPES.MENTIONS]: 'mentions',
  [RELATIONSHIP_TYPES.ILLUSTRATES]: 'dct:references',
  [RELATIONSHIP_TYPES.CITES]: 'citation',
  [RELATIONSHIP_TYPES.SHARES_THEME_WITH]: 'skos:related',
};

/** Full graph as JSON-LD (Schema.org + SKOS + Dublin Core vocabulary). */
export function exportJSONLD(graph = getDefaultGraph()) {
  const context = {
    '@vocab': 'https://schema.org/',
    skos: 'http://www.w3.org/2004/02/skos/core#',
    dct: 'http://purl.org/dc/terms/',
  };
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const nodeGraph = graph.nodes.map((n) => {
    const entry = {
      '@id': n.uri,
      '@type': TYPE_MAP[n.type] || 'Thing',
      identifier: n.id,
      name: Object.values(n.labels || {})[0] || n.id,
    };
    if (Object.keys(n.labels || {}).length > 1) {
      entry['skos:prefLabel'] = Object.entries(n.labels).map(([lang, value]) => ({ '@language': lang, '@value': value }));
    }
    if (n.aliases && n.aliases.length) entry['skos:altLabel'] = n.aliases;
    if (n.createdAt) entry['dct:created'] = n.createdAt;
    if (n.updatedAt) entry['dct:modified'] = n.updatedAt;
    return entry;
  });

  for (const rel of graph.relationships) {
    const predicate = REL_PREDICATE[rel.type];
    if (!predicate) continue;
    const sourceEntry = nodeGraph.find((n) => n.identifier === rel.source);
    const targetNode = byId.get(rel.target);
    if (!sourceEntry || !targetNode) continue;
    if (!sourceEntry[predicate]) sourceEntry[predicate] = [];
    if (Array.isArray(sourceEntry[predicate])) sourceEntry[predicate].push({ '@id': targetNode.uri });
  }

  return { '@context': context, '@graph': nodeGraph };
}

/** A single bundle containing every export format + raw canonical content, for AI/CLI consumers. */
export function exportKnowledge(graph = getDefaultGraph(), editorialContentMap = defaultEditorialContent) {
  return {
    generatedFrom: 'canonical-editorial-layer',
    version: graph.version,
    contentVersion: graph.contentVersion,
    editorialContent: editorialContentMap,
    graph,
    jsonld: exportJSONLD(graph),
  };
}

export default { exportJSON, exportJSONLD, exportCSV, exportNDJSON, exportKnowledge };
