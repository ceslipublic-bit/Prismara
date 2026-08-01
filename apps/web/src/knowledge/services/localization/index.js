/**
 * Knowledge Services Layer — Service 7: Localization Service
 * Deterministic language resolution over canonical editorial content.
 * Does not perform translation itself — resolves which language a
 * canonical entity is available in, and which locale should be served
 * as fallback.
 */
import { editorialContent as defaultEditorialContent } from '../../graphBuilder.js';

export const DEFAULT_FALLBACK_LANGUAGE = 'en';

/** The canonical language a page's literal content is authored in. */
export function resolveLanguage(slug, editorialContentMap = defaultEditorialContent) {
  const content = editorialContentMap[slug];
  return content ? content.language || DEFAULT_FALLBACK_LANGUAGE : null;
}

/**
 * Whether `slug` declares a translated variant for `lang`. This layer
 * does not fetch/produce translated copy (that stays in translations.js
 * / LanguageContext) — it only resolves availability, deterministically.
 */
export function getTranslation(slug, lang, editorialContentMap = defaultEditorialContent) {
  const content = editorialContentMap[slug];
  if (!content) return null;
  const available = (content.translationLinks || []).includes(lang);
  return {
    slug,
    lang,
    available,
    path: content.path,
  };
}

/** The site-wide fallback language, used when a requested locale has no variant. */
export function getFallback() {
  return DEFAULT_FALLBACK_LANGUAGE;
}

/** slug -> declared translationLinks, for building hreflang/sitemaps etc. */
export function mapLanguages(editorialContentMap = defaultEditorialContent) {
  const map = {};
  for (const [slug, content] of Object.entries(editorialContentMap)) {
    map[slug] = content.translationLinks || [DEFAULT_FALLBACK_LANGUAGE];
  }
  return map;
}

export default { resolveLanguage, getTranslation, getFallback, mapLanguages };
