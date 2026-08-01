import { useEffect, useState } from 'react';
import { getResonancesForEntity } from '@/resonance/resonanceService';

/**
 * PRISMARA — PHASE VII: Resonance Engine hook.
 * Lazily loads curated resonance threads for one canonical entity
 * reference (e.g. "page:philosophy"). Never fires on mount unless a
 * component actually renders it — call it only inside a lazily-loaded
 * resonance UI component so it has zero cost on initial page render.
 */
export function useResonance(entityRef) {
  const [resonances, setResonances] = useState([]);
  const [loading, setLoading] = useState(!!entityRef);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!entityRef) {
      setResonances([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    getResonancesForEntity(entityRef)
      .then((items) => {
        if (!cancelled) setResonances(items);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [entityRef]);

  return { resonances, loading, error };
}

export default useResonance;
