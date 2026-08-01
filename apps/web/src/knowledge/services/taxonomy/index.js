/**
 * Knowledge Services Layer — Service 6: Taxonomy Service
 * Deterministic aggregation over categories/themes/concepts/keywords.
 */
import { editorialContent as defaultEditorialContent } from '../../graphBuilder.js';

function groupBy(editorialContentMap, field) {
  const map = {};
  for (const [slug, content] of Object.entries(editorialContentMap)) {
    for (const value of content[field] || []) {
      if (!map[value]) map[value] = [];
      map[value].push(slug);
    }
  }
  for (const key of Object.keys(map)) map[key].sort();
  return map;
}

/** Category -> sorted slugs map. */
export function getCategories(editorialContentMap = defaultEditorialContent) {
  return groupBy(editorialContentMap, 'categories');
}

/** Theme -> sorted slugs map. */
export function getThemes(editorialContentMap = defaultEditorialContent) {
  return groupBy(editorialContentMap, 'themes');
}

/** Concept -> sorted slugs map. */
export function getConcepts(editorialContentMap = defaultEditorialContent) {
  return groupBy(editorialContentMap, 'concepts');
}

/** Tag/keyword -> sorted slugs map. */
export function getTags(editorialContentMap = defaultEditorialContent) {
  return groupBy(editorialContentMap, 'tags');
}

/** Collections are categories viewed as named groups (id + members), for consumers that want a list, not a map. */
export function getCollections(editorialContentMap = defaultEditorialContent) {
  return Object.entries(getCategories(editorialContentMap))
    .map(([name, slugs]) => ({ name, slugs }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export default { getCategories, getThemes, getConcepts, getTags, getCollections };
