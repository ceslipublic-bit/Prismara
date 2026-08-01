/**
 * PRISMARA — PHASE V: Semantic Knowledge Graph — optional runtime reader.
 * ----------------------------------------------------------------------
 * Progressive enhancement only. This hook fetches the STATIC files
 * generated at build time by `apps/web/scripts/generate-graph.mjs`
 * (served from `/graph/*.json` in production). It performs zero graph
 * construction or inference in the browser — it only reads pre-computed
 * JSON. If the files are missing (e.g. local dev, where `postbuild` has
 * not run) it fails silently and callers get an empty result, exactly
 * like the rest of the site behaves if PocketBase or any other optional
 * enhancement is unavailable — editorial pages never depend on this.
 */
import { useEffect, useState } from 'react';

let sitemapRelationshipsCache = null;
let sitemapRelationshipsPromise = null;

async function loadSitemapRelationships() {
  if (sitemapRelationshipsCache) return sitemapRelationshipsCache;
  if (!sitemapRelationshipsPromise) {
    sitemapRelationshipsPromise = fetch('/graph/sitemap-relationships.json')
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => ({}))
      .then((data) => {
        sitemapRelationshipsCache = data;
        return data;
      });
  }
  return sitemapRelationshipsPromise;
}

/**
 * Returns the array of related page paths for the given canonical path,
 * derived from the build-time semantic graph's RELATES_TO relationships.
 * Returns [] while loading or if the graph is unavailable — never throws,
 * never blocks rendering.
 * @param {string} pagePath - e.g. "/philosophy"
 * @returns {string[]}
 */
export function useRelatedPages(pagePath) {
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let cancelled = false;
    loadSitemapRelationships().then((map) => {
      if (!cancelled) setRelated(map?.[pagePath] || []);
    });
    return () => {
      cancelled = true;
    };
  }, [pagePath]);

  return related;
}
