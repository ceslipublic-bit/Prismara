import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * PRISMARA — PHASE XII: Knowledge Journeys.
 * Renders a graph-derived reading path (`discovery.getKnowledgeJourney`) —
 * connected ideas rather than a fixed menu order. Purely a navigation aid;
 * it does not replace the existing site navigation and disappears if the
 * graph produces fewer than two connected pages.
 */
const KnowledgeJourney = ({ journey = [], className = '' }) => {
  if (!journey || journey.length < 2) return null;

  return (
    <section className={`max-w-4xl mx-auto ${className}`} aria-label="Knowledge journey">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70 mb-6 text-center">
        Continue the Journey
      </h2>
      <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-4">
        {journey.map((page, i) => (
          <li key={page.slug} className="flex items-center gap-2">
            <Link
              to={page.path}
              className="px-4 py-2 rounded-full border border-border/60 text-sm text-foreground/80 hover:border-primary/60 hover:text-primary hover:bg-primary/5 transition-colors duration-300"
            >
              {typeof page.title === 'string' ? page.title : page.slug}
            </Link>
            {i < journey.length - 1 && (
              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40" strokeWidth={1.75} />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};

export default KnowledgeJourney;
