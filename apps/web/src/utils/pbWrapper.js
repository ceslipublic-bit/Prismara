import pb from '@/lib/pocketbaseClient.js';
import { logDebug } from './debugLogger.js';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Wrapper for PocketBase operations with exponential backoff retry and logging.
 */
export const fetchWithRetry = async (collection, operation, args, retries = 3) => {
  const delays = [1000, 2000, 4000];
  
  for (let i = 0; i < retries; i++) {
    try {
      logDebug('INFO', `PB Op Started: ${collection}.${operation}`, { attempt: i + 1, args });
      const result = await pb.collection(collection)[operation](...args);
      logDebug('INFO', `PB Op Success: ${collection}.${operation}`);
      return result;
    } catch (error) {
      logDebug('WARN', `PB Op Failed: ${collection}.${operation} (Attempt ${i + 1})`, error.message);
      
      if (i === retries - 1) {
        logDebug('ERROR', `PB Op Fatal: ${collection}.${operation}`, error.message);
        throw error;
      }
      
      await delay(delays[i]);
    }
  }
};