#!/usr/bin/env node
/**
 * PRISMARA — PHASE V/VI: Semantic Knowledge Graph — build-time generator.
 * ----------------------------------------------------------------------
 * Thin build-time wrapper around the Knowledge Services Layer
 * (`src/knowledge/`). Graph construction itself lives in
 * `src/knowledge/graphBuilder.js` — the single source of truth, shared
 * with the in-app/React/API consumers — so this script only:
 *   1. Builds the graph from the Canonical Editorial Layer.
 *   2. Validates it via the Validation Service.
 *   3. Serializes it via the Export Service into static files under
 *      `<dist>/graph/`.
 *
 * The build FAILS (non-zero exit) if validation finds broken canonical
 * references — every other, non-structural issue (e.g. missing
 * translations) is logged but does not block deployment.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { buildGraph, editorialContent } from '../src/knowledge/graphBuilder.js';
import { validateGraph } from '../src/knowledge/services/validation/index.js';
import {
  exportJSON,
  exportNDJSON,
  exportCSV,
  exportJSONLD,
} from '../src/knowledge/services/exports/index.js';

const BUILD_DIR = path.resolve(process.cwd(), '../../dist/apps/web');
const OUT_DIR = path.join(BUILD_DIR, 'graph');

async function main() {
  const graph = buildGraph(editorialContent);

  // ---- Build integration: validate before writing any output. ----
  const report = validateGraph(graph, editorialContent);
  if (report.errors.length > 0) {
    console.warn(`[generate-graph] Validation found ${report.errors.length} issue(s):`);
    for (const err of report.errors) {
      console.warn(`  - [${err.code}] ${err.slug || err.relationship || ''} ${err.detail || ''}`.trim());
    }
  }
  if (report.hasBrokenReferences) {
    console.error(
      `[generate-graph] FATAL: ${report.summary.brokenReferenceCount} broken canonical reference(s) detected. Build aborted.`
    );
    process.exit(1);
  }

  await mkdir(OUT_DIR, { recursive: true });

  await writeFile(path.join(OUT_DIR, 'graph.json'), exportJSON(graph), 'utf8');
  await writeFile(path.join(OUT_DIR, 'graph.ndjson'), exportNDJSON(graph), 'utf8');
  await writeFile(path.join(OUT_DIR, 'graph.csv'), exportCSV(graph), 'utf8');
  await writeFile(path.join(OUT_DIR, 'graph.jsonld'), JSON.stringify(exportJSONLD(graph), null, 2), 'utf8');

  const entities = {};
  for (const n of graph.nodes) {
    entities[n.id] = { uri: n.uri, type: n.type, label: Object.values(n.labels || {})[0] || n.id };
  }
  await writeFile(path.join(OUT_DIR, 'entities.json'), JSON.stringify(entities, null, 2), 'utf8');

  const relByType = {};
  for (const rel of graph.relationships) {
    if (!relByType[rel.type]) relByType[rel.type] = [];
    relByType[rel.type].push({ source: rel.source, target: rel.target });
  }
  await writeFile(path.join(OUT_DIR, 'relationships.json'), JSON.stringify(relByType, null, 2), 'utf8');

  const RELATES_TO = 'RELATES_TO';
  const sitemapRelationships = {};
  for (const [slug, content] of Object.entries(editorialContent)) {
    const pageNodeId = `page:${slug}`;
    const related = graph.relationships
      .filter((r) => r.source === pageNodeId && r.type === RELATES_TO)
      .map((r) => graph.nodes.find((n) => n.id === r.target))
      .filter(Boolean)
      .map((n) => n.path);
    sitemapRelationships[content.path] = related;
  }
  await writeFile(
    path.join(OUT_DIR, 'sitemap-relationships.json'),
    JSON.stringify(sitemapRelationships, null, 2),
    'utf8'
  );

  // ---- Reproducibility check: rebuilding from the same content must be byte-identical. ----
  const rebuilt = buildGraph(editorialContent);
  const reproducible = exportJSON(rebuilt) === exportJSON(graph);
  if (!reproducible) {
    console.warn('[generate-graph] WARNING: graph output is not reproducible across an identical rebuild.');
  }

  console.log(
    `[generate-graph] Wrote ${graph.nodes.length} nodes / ${graph.relationships.length} relationships to ${path.relative(
      process.cwd(),
      OUT_DIR
    )}/ (reproducible: ${reproducible})`
  );
}

main().catch((err) => {
  console.error('[generate-graph] Fatal error:', err);
  process.exit(1);
});
