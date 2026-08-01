/**
 * PRISMARA — PHASE VII: Resonance Engine — Data Access Service
 * ----------------------------------------------------------------------
 * The ONLY module that talks to the `resonances` PocketBase collection.
 * Deliberately separate from `src/knowledge/*` (which stays PocketBase-
 * free and deterministic) — this is the interpretive, mutable layer, not
 * the canonical/graph layer. Every function is safe to call lazily, on
 * demand, from a hook or an admin curation screen; nothing here runs at
 * import time or blocks initial page render.
 */
import pb from '@/lib/pocketbaseClient';
import { REVIEW_STATUSES } from './resonanceSchema';

const COLLECTION = 'resonances';

/**
 * Fetch approved resonance threads touching a given entity, in either
 * direction (source or target). Returns [] on any failure so a missing
 * collection, a network hiccup, or zero curated data never breaks the
 * page — resonance is always optional.
 */
export async function getResonancesForEntity(entityRef, { includePending = false } = {}) {
  if (!entityRef) return [];
  try {
    const statusFilter = includePending
      ? ''
      : `&& review_status = '${REVIEW_STATUSES.APPROVED}'`;
    const filter = pb.filter(
      `(source_entity = {:ref} || target_entity = {:ref}) ${statusFilter}`,
      { ref: entityRef },
    );
    const records = await pb.collection(COLLECTION).getFullList({
      filter,
      sort: '-created',
      requestKey: `resonance-${entityRef}`,
    });
    return records.map(normalizeRecord);
  } catch (err) {
    console.warn('Resonance Engine: could not load resonances', err);
    return [];
  }
}

export async function listAllResonances({ status } = {}) {
  try {
    const filter = status ? pb.filter('review_status = {:status}', { status }) : '';
    const records = await pb.collection(COLLECTION).getFullList({
      filter,
      sort: '-created',
      requestKey: 'resonance-admin-list',
    });
    return records.map(normalizeRecord);
  } catch (err) {
    console.warn('Resonance Engine: could not load resonance list', err);
    return [];
  }
}

export async function createResonance(payload) {
  const record = await pb.collection(COLLECTION).create({
    source_entity: payload.sourceEntity,
    target_entity: payload.targetEntity,
    resonance_type: payload.resonanceType,
    explanation: payload.explanation,
    confidence_score: payload.confidenceScore ?? null,
    author_type: payload.authorType || 'human',
    author_label: payload.authorLabel || '',
    review_status: payload.reviewStatus || REVIEW_STATUSES.PENDING,
    language: payload.language || 'en',
  });
  return normalizeRecord(record);
}

export async function updateResonance(id, patch) {
  const record = await pb.collection(COLLECTION).update(id, patch);
  return normalizeRecord(record);
}

export async function setReviewStatus(id, status) {
  return updateResonance(id, { review_status: status });
}

export async function deleteResonance(id) {
  await pb.collection(COLLECTION).delete(id);
}

function normalizeRecord(record) {
  return {
    id: record.id,
    sourceEntity: record.source_entity,
    targetEntity: record.target_entity,
    resonanceType: record.resonance_type,
    explanation: record.explanation,
    confidenceScore: record.confidence_score ?? null,
    authorType: record.author_type,
    authorLabel: record.author_label,
    reviewStatus: record.review_status,
    language: record.language,
    created: record.created,
    updated: record.updated,
  };
}

export default {
  getResonancesForEntity,
  listAllResonances,
  createResonance,
  updateResonance,
  setReviewStatus,
  deleteResonance,
};
