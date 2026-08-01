import React, { useState } from 'react';
import { Sparkles, ChevronDown, Compass } from 'lucide-react';
import { useResonance } from '@/hooks/useResonance';
import { RESONANCE_TYPES, entityRef } from '@/resonance/resonanceSchema';
import { resolveSlug } from '@/knowledge/services/entityResolver/index.js';

/**
 * PRISMARA — PHASE VII: Resonance Engine — "This resonates with..." panel.
 *
 * Discovery, not recommendation: no ranking by popularity, no algorithmic
 * score surfaced to the visitor, entries shown in curation order. Fully
 * optional — renders nothing if no curated resonance exists for this
 * entity, and the host page works identically either way. Meant to be
 * mounted via React.lazy() so it never affects the initial page bundle
 * or paint of the page it's attached to.
 */
function labelForEntity(ref) {
  const { kind, id } = entityRef.parse(ref);
  if (kind === 'page') {
    const content = resolveSlug(id);
    const title = typeof content?.title === 'string' ? content.title : null;
    return title || id;
  }
  if (kind === 'track') return `Track · ${id}`;
  if (kind === 'concept') return `Concept · ${id}`;
  return ref;
}

const ResonanceThread = ({ entity, className = '' }) => {
  const { resonances, loading } = useResonance(entity);
  const [open, setOpen] = useState(false);

  if (loading || resonances.length === 0) return null;

  return (
    <section
      className={`max-w-2xl mx-auto mt-16 border-t border-border/50 pt-8 ${className}`}
      aria-label="Resonance exploration"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 text-left group"
      >
        <span className="flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-muted-foreground group-hover:text-foreground transition-colors">
          <Sparkles className="w-4 h-4 text-primary" strokeWidth={1.75} />
          This resonates with&hellip;
        </span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <ul className="mt-6 space-y-6">
          {resonances.map((r) => {
            const other = r.sourceEntity === entity ? r.targetEntity : r.sourceEntity;
            const type = RESONANCE_TYPES[r.resonanceType];
            return (
              <li key={r.id} className="pl-4 border-l-2 border-primary/30">
                <div className="flex items-center gap-2 mb-1.5">
                  <Compass className="w-3.5 h-3.5 text-primary/70" strokeWidth={1.75} />
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary/80">
                    {type?.label || r.resonanceType}
                  </span>
                  <span className="text-xs text-muted-foreground/70">&middot; {labelForEntity(other)}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.explanation}</p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default ResonanceThread;
