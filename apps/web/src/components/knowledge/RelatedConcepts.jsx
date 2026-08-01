import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon } from 'lucide-react';

/**
 * PRISMARA — PHASE XII: Related Concepts.
 * Renders the semantic concepts a page illustrates, derived entirely from
 * the Semantic Knowledge Graph (ILLUSTRATES edges). No manual linking, no
 * duplicated copy — just the concept labels already present in
 * `editorialContent.js`. Renders nothing when the graph has no concepts
 * for this page.
 */
const RelatedConcepts = ({ concepts = [], className = '' }) => {
  if (!concepts || concepts.length === 0) return null;

  return (
    <section className={`max-w-3xl mx-auto ${className}`} aria-label="Related concepts">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70 mb-5 text-center">
        Related Concepts
      </h2>
      <ul className="flex flex-wrap justify-center gap-2.5">
        {concepts.map((concept) => (
          <li key={concept.id}>
            <Link
              to="/philosophy"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border/60 bg-card/60 text-sm text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors duration-300"
            >
              <Hexagon className="w-3 h-3 opacity-60" strokeWidth={1.75} />
              {concept.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RelatedConcepts;
