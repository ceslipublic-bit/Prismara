import pb from '@/lib/pocketbaseClient';

/**
 * Clears all localStorage and sessionStorage keys related to tracks, queue, and caching.
 */
export const clearAllStorage = () => {
  const patterns = ['track', 'queue', 'cache', 'player', 'qs_'];
  const storages = [window.localStorage, window.sessionStorage];

  storages.forEach((storage) => {
    Object.keys(storage).forEach((key) => {
      const lowerKey = key.toLowerCase();
      if (patterns.some((p) => lowerKey.includes(p))) {
        storage.removeItem(key);
      }
    });
  });
};

/**
 * Returns a cache-busting query string for raw fetch requests.
 * @returns {string} e.g. "?t=1620000000000"
 */
export const getCacheBustUrl = () => {
  return `?t=${Date.now()}`;
};

/**
 * Fetches the fresh count of tracks from the unified_music_library database.
 * Uses cache-busting parameters.
 * @returns {Promise<number>} Total track count
 */
export const getDbTrackCount = async () => {
  try {
    const res = await pb.collection('unified_music_library').getList(1, 1, {
      $autoCancel: false,
      requestKey: null,
      t: Date.now() // Cache buster
    });
    return res.totalItems;
  } catch (error) {
    console.error('Failed to get DB track count:', error);
    return 0;
  }
};

/**
 * Returns the current queue size from the passed AudioPlayerContext queue array.
 * @param {Array} queue - The queue array from AudioPlayerContext
 * @returns {number} Length of the queue
 */
export const getQueueTrackCount = (queue) => {
  return Array.isArray(queue) ? queue.length : 0;
};

/**
 * Counts the number of cached keys in localStorage matching track/queue patterns.
 * @returns {number} Number of matching keys
 */
export const getCachedTrackCount = () => {
  const patterns = ['track', 'queue', 'cache', 'qs_'];
  let count = 0;
  Object.keys(window.localStorage).forEach((key) => {
    const lowerKey = key.toLowerCase();
    if (patterns.some((p) => lowerKey.includes(p))) {
      count++;
    }
  });
  return count;
};

/**
 * Logs the current cache status to the console.
 * @param {number} dbCount 
 * @param {number} queueCount 
 * @param {number} cachedCount 
 */
export const logCacheStatus = (dbCount, queueCount, cachedCount) => {
  console.log(`Cache Status -> DB Tracks: ${dbCount} | Queue Tracks: ${queueCount} | Cached Keys: ${cachedCount}`);
};