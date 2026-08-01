import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Music2, FolderOpen, Newspaper, Hexagon } from 'lucide-react';

const SECTIONS = [
  { key: 'philosophy', label: 'Related Philosophy', icon: BookOpen },
  { key: 'music', label: 'Related Music', icon: Music2 },
  { key: 'projects', label: 'Related Projects', icon: FolderOpen },
  { key: 'articles', label: 'Related Articles', icon: Newspaper },
  { key: 'concepts', label: 'Related Concepts', icon: Hexagon },
];

/**
 * PRISMARA — PHASE XII: Dynamic Context Panel.
 * Every section is populated exclusively from graph relationships
 * (`discovery.getContextPanel`). Sections with no graph data are omitted
 * — never padded with placeholder content. If every section is empty the
 * whole panel renders nothing.
 */
const KnowledgeContextPanel = ({ contextPanel, className = '' }) => {
  if (!contextPanel) return null;

  const visibleSections = SECTIONS.filter((s) => (contextPanel[s.key] || []).length > 0);
  if (visibleSections.length === 0) return null;

  return (
    <section
      className={`max-w-4xl mx-auto grid gap-8 sm:grid-cols-2 ${className}`}
      aria-label="Knowledge context"
    >
      {visibleSections.map(({ key, label, icon: Icon }) => {
        const items = contextPanel[key];
        return (
          <div key={key} className="border border-border/50 rounded-xl p-6 bg-card/40">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground/80 mb-4">
              <Icon className="w-4 h-4 text-primary/70" strokeWidth={1.75} />
              {label}
            </h3>
            <ul className="space-y-2.5">
              {items.map((item) => {
                const to = item.path || null;
                const text = item.label || (typeof item.title === 'string' ? item.title : item.slug || item.id);
                return (
                  <li key={item.id || item.slug}>
                    {to ? (
                      <Link to={to} className="text-sm text-foreground/80 hover:text-primary transition-colors">
                        {text}
                      </Link>
                    ) : (
                      <span className="text-sm text-foreground/70">{text}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </section>
  );
};

export default KnowledgeContextPanel;
