/**
 * PRISMARA — PHASE XII: Knowledge Experiences — React binding.
 * ----------------------------------------------------------------------
 * Thin, memoized wrapper around the pure `discovery` Knowledge Service.
 * All computation happens synchronously in-memory from the canonical
 * editorial content already bundled with the app — no network fetch, no
 * PocketBase, no AI dependency. Works identically with or without any
 * optional service enabled.
 */
import { useMemo } from 'react';
import { getDefaultGraph } from '@/knowledge/graphBuilder.js';
import {
  getContextPanel,
  getKnowledgeJourney,
  getExplorationPaths,
} from '@/knowledge/services/discovery/index.js';

/**
 * @param {string} slug - canonical editorial slug, e.g. "philosophy"
 * @returns {{ contextPanel: object, explorationPaths: object, journey: object[] }}
 */
export function useKnowledgeExperience(slug) {
  return useMemo(() => {
    const graph = getDefaultGraph();
    return {
      contextPanel: getContextPanel(slug, graph),
      explorationPaths: getExplorationPaths(slug, graph),
      journey: getKnowledgeJourney(slug, graph),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
}

export default useKnowledgeExperience;
