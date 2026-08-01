/**
 * PRISMARA — PHASE VI: Knowledge Services Layer — public entry point
 * ----------------------------------------------------------------------
 * The reusable intelligence layer sitting between the Semantic Knowledge
 * Graph and every consumer (React, static pre-rendering, search, APIs,
 * AI systems, future mobile apps, future publishing tools).
 *
 * Contains NO presentation logic. Operates exclusively on the Canonical
 * Editorial Layer (`src/content/editorialContent.js`) and the generated
 * Semantic Knowledge Graph (`src/knowledge/graphBuilder.js`).
 *
 * Every service is:
 *   - Stateless  — pure functions, given identical input -> identical output
 *   - Deterministic — no randomness, no AI, no heuristics, no runtime learning
 *   - Independent — no React, no PocketBase, no browser APIs
 *   - Reusable — callable unmodified from build scripts, React, Node.js,
 *                the Express API layer, or future CLI tools
 *
 * Usage:
 *   import knowledge from '@/knowledge';
 *   knowledge.navigation.getRelatedPages('philosophy');
 *
 *   // or, named:
 *   import { entityResolver, buildGraph } from '@/knowledge';
 */
import { buildGraph, getDefaultGraph, editorialContent, SITE_ORIGIN } from './graphBuilder.js';

import * as entityResolver from './services/entityResolver/index.js';
import * as relationshipResolver from './services/relationshipResolver/index.js';
import * as navigation from './services/navigation/index.js';
import * as citations from './services/citations/index.js';
import * as timeline from './services/timeline/index.js';
import * as taxonomy from './services/taxonomy/index.js';
import * as localization from './services/localization/index.js';
import * as exportsService from './services/exports/index.js';
import * as validation from './services/validation/index.js';
import * as search from './services/search/index.js';
import * as discovery from './services/discovery/index.js';

export {
  buildGraph,
  getDefaultGraph,
  editorialContent,
  SITE_ORIGIN,
  entityResolver,
  relationshipResolver,
  navigation,
  citations,
  timeline,
  taxonomy,
  localization,
  exportsService,
  validation,
  search,
  discovery,
};

const knowledge = {
  buildGraph,
  getDefaultGraph,
  editorialContent,
  entityResolver,
  relationshipResolver,
  navigation,
  citations,
  timeline,
  taxonomy,
  localization,
  exports: exportsService,
  validation,
  search,
  discovery,
};

export default knowledge;
