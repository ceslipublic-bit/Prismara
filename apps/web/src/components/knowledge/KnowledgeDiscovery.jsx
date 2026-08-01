import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Layers, GitBranch, History, ChevronRight } from 'lucide-react';

const TABS = [
  { key: 'relatedIdeas', label: 'Explore related ideas', icon: Compass },
  { key: 'foundationalConcepts', label: 'Explore foundational concepts', icon: Layers },
  { key: 'neighboringConcepts', label: 'Explore neighboring concepts', icon: GitBranch },
  { key: 'evolutionPath', label: 'Explore evolution paths', icon: History },
];

function renderResults(key, paths) {
  if (key === 'relatedIdeas') {
    const items = paths.relatedIdeas || [];
    if (items.length === 0) return <EmptyNote text="No related ideas yet in the graph." />;
    return (
      <ul className="space-y-2">
        {items.map((p) => (
          <li key={p.slug}>
            <Link to={p.path} className="flex items-center gap-1.5 text-sm text-foreground/80 hover:text-primary transition-colors">
              <ChevronRight className="w-3.5 h-3.5 opacity-50" strokeWidth={1.75} />
              {typeof p.title === 'string' ? p.title : p.slug}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  if (key === 'foundationalConcepts') {
    const items = paths.foundationalConcepts || [];
    if (items.length === 0) return <EmptyNote text="No foundational concepts derived for this page yet." />;
    return (
      <ul className="flex flex-wrap gap-2">
        {items.map((c) => (
          <li key={c.id} className="px-3 py-1 rounded-full border border-border/50 text-sm text-foreground/80">
            {c.label}
          </li>
        ))}
      </ul>
    );
  }

  if (key === 'neighboringConcepts') {
    const items = paths.neighboringConcepts || [];
    if (items.length === 0) return <EmptyNote text="No neighboring concepts in the graph yet." />;
    return (
      <ul className="flex flex-wrap gap-2">
        {items.map((c) => (
          <li key={c.id} className="px-3 py-1 rounded-full border border-border/50 text-sm text-foreground/80">
            {c.label}
          </li>
        ))}
      </ul>
    );
  }

  const { previous, next } = paths.evolutionPath || {};
  if (!previous && !next) return <EmptyNote text="No chronological neighbours found." />;
  return (
    <div className="space-y-2 text-sm">
      {previous && (
        <p className="text-foreground/80">
          <span className="text-muted-foreground/70 mr-2">Before:</span>
          <Link to={previous.path} className="hover:text-primary transition-colors">{previous.title}</Link>
        </p>
      )}
      {next && (
        <p className="text-foreground/80">
          <span className="text-muted-foreground/70 mr-2">After:</span>
          <Link to={next.path} className="hover:text-primary transition-colors">{next.title}</Link>
        </p>
      )}
    </div>
  );
}

const EmptyNote = ({ text }) => <p className="text-sm text-muted-foreground/60 italic">{text}</p>;

/**
 * PRISMARA — PHASE XII: Knowledge Discovery.
 * Graph-driven exploration mechanisms — every tab resolves from
 * `discovery.getExplorationPaths`, nothing here is manually curated.
 */
const KnowledgeDiscovery = ({ explorationPaths, className = '' }) => {
  const [active, setActive] = useState('relatedIdeas');
  if (!explorationPaths) return null;

  return (
    <section className={`max-w-3xl mx-auto ${className}`} aria-label="Knowledge discovery">
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setActive(key)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 ${
              active === key
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary/60 text-secondary-foreground hover:bg-secondary'
            }`}
          >
            <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
            {label}
          </button>
        ))}
      </div>
      <div className="min-h-[3rem]">{renderResults(active, explorationPaths)}</div>
    </section>
  );
};

export default KnowledgeDiscovery;
