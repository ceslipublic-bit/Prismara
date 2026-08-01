import { useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { getEditorialContent } from '@/content/editorialContent.js';

const RESOLVABLE_FIELDS = ['title', 'subtitle', 'summary', 'body', 'breadcrumbName'];

/**
 * Resolves a single canonical field, following an { i18nKey, prefix?, suffix? }
 * reference through the existing translation system when present, otherwise
 * returning the literal value as-is.
 */
function resolveField(field, t) {
  if (field && typeof field === 'object' && !Array.isArray(field) && field.i18nKey) {
    const translated = t(field.i18nKey);
    const prefix = field.prefix || '';
    const suffix = field.suffix || '';
    return `${prefix}${translated}${suffix}`;
  }
  return field;
}

/**
 * PRISMARA — PHASE IV.1: canonical editorial content resolver.
 *
 * React pages call this instead of hand-assembling title/description/body
 * strings. It reads the single canonical object for `slug` and resolves any
 * i18n-linked fields through the existing LanguageContext, so pages become
 * presentation templates over one source of truth rather than owning their
 * own copy of the metadata shape.
 *
 * @param {string} slug - key in editorialContent.js (e.g. "philosophy")
 * @returns {(import('@/content/editorialSchema.js').EditorialContentObject|null)}
 */
export function useEditorialContent(slug) {
  const { t } = useLanguage();
  const raw = getEditorialContent(slug);

  return useMemo(() => {
    if (!raw) return null;
    const resolved = { ...raw };
    RESOLVABLE_FIELDS.forEach((field) => {
      if (field in raw) {
        resolved[field] = resolveField(raw[field], t);
      }
    });
    return resolved;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw, t]);
}

export default useEditorialContent;
