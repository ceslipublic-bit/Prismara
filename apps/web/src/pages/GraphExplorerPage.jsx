import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Waypoints } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { getGraphForVisualization } from '@/knowledge/services/discovery/index.js';
import GraphExplorer from '@/components/knowledge/GraphExplorer.jsx';

/**
 * PRISMARA — PHASE XII: Graph Exploration.
 * Optional visual interface over the Semantic Knowledge Graph. Purely a
 * new presentation surface — it introduces no new data, only visualizes
 * the graph already derived deterministically from canonical editorial
 * content. Existing routes, SEO, and translations are untouched.
 */
const GraphExplorerPage = () => {
  const { language } = useLanguage();
  const graph = useMemo(() => getGraphForVisualization(), []);

  return (
    <div className="min-h-screen px-6 pt-32 pb-24 md:pt-40">
      <Helmet>
        <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} />
        <title>Knowledge Graph | Prismara Quest</title>
        <meta
          name="description"
          content="An interactive visualization of the ideas, concepts, and pages connected across Prismara's semantic knowledge graph."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <Waypoints className="w-10 h-10 text-primary mx-auto mb-4 opacity-80" strokeWidth={1.5} />
          <h1 className="text-3xl md:text-5xl font-serif text-foreground mb-3">Knowledge Graph</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            A living map of Prismara's canonical knowledge — every node and connection here is
            derived directly from the editorial content itself.
          </p>
        </div>

        <GraphExplorer graph={graph} className="h-[520px]" />
      </div>
    </div>
  );
};

export default GraphExplorerPage;
