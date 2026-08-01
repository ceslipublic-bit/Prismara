/**
 * Knowledge Services Layer — Service 5: Timeline Service
 * Deterministic chronological ordering over canonical editorial content.
 */
import { editorialContent as defaultEditorialContent } from '../../graphBuilder.js';

/** Stable chronological sort by an ISO date field (default `publishedAt`), ties broken by slug. */
export function sortChronologically(entries, dateKey = 'publishedAt') {
  return entries
    .slice()
    .sort((a, b) => {
      const da = a[dateKey] || '';
      const db = b[dateKey] || '';
      if (da === db) return String(a.slug || '').localeCompare(String(b.slug || ''));
      return da.localeCompare(db);
    });
}

/** Full timeline: every canonical page as { slug, path, title, publishedAt, updatedAt }, oldest first. */
export function getTimeline(editorialContentMap = defaultEditorialContent) {
  const entries = Object.entries(editorialContentMap).map(([slug, content]) => ({
    slug,
    path: content.path,
    title: typeof content.title === 'string' ? content.title : slug,
    publishedAt: content.publishedAt || null,
    updatedAt: content.updatedAt || null,
  }));
  return sortChronologically(entries, 'publishedAt');
}

/** The entry immediately preceding `slug` in the chronological timeline, or null. */
export function getPrevious(slug, editorialContentMap = defaultEditorialContent) {
  const timeline = getTimeline(editorialContentMap);
  const index = timeline.findIndex((e) => e.slug === slug);
  return index > 0 ? timeline[index - 1] : null;
}

/** The entry immediately following `slug` in the chronological timeline, or null. */
export function getNext(slug, editorialContentMap = defaultEditorialContent) {
  const timeline = getTimeline(editorialContentMap);
  const index = timeline.findIndex((e) => e.slug === slug);
  return index >= 0 && index < timeline.length - 1 ? timeline[index + 1] : null;
}

export default { getTimeline, getPrevious, getNext, sortChronologically };
