import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';

export const useLyrics = (trackId) => {
  const [lyrics, setLyrics] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!trackId) {
      setLyrics([]);
      return;
    }

    const fetchLyrics = async () => {
      setIsLoading(true);
      setError(null);
      try {
        console.log(`[useLyrics] Fetching track record for lyrics: ${trackId}`);
        // 1. Fetch track from unified_music_library
        const record = await pb.collection('unified_music_library').getOne(trackId, { $autoCancel: false });
        
        // 2. Extract lyrics
        const rawLyrics = record.lyrics || '';
        
        // 3. Handle empty/missing lyrics gracefully
        if (!rawLyrics.trim()) {
          console.log('[useLyrics] Lyrics field is empty for this track.');
          setLyrics([]);
          setIsLoading(false);
          return;
        }

        const lines = rawLyrics.split('\n');
        const parsed = [];
        let hasTimestamps = false;

        // 4. Parse LRC format correctly
        for (const line of lines) {
          const match = line.match(/\[(\d{2}):(\d{2}(?:\.\d{1,3})?)\](.*)/);
          if (match) {
            hasTimestamps = true;
            const time = parseInt(match[1], 10) * 60 + parseFloat(match[2]);
            const text = match[3].trim();
            if (text) {
              parsed.push({ time, text });
            }
          }
        }

        // 5. Handle plain text format
        if (!hasTimestamps) {
          console.log('[useLyrics] No LRC tags found. Parsing as plain text.');
          const plainParsed = lines
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .map(line => ({ time: null, text: line }));
          setLyrics(plainParsed);
        } else {
          console.log(`[useLyrics] Successfully parsed ${parsed.length} LRC timed lines.`);
          setLyrics(parsed);
        }

      } catch (err) {
        // 6. Error handling with logging
        console.error('[useLyrics] Error fetching/parsing lyrics:', err);
        setError(err.message);
        setLyrics([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLyrics();
  }, [trackId]);

  // 7. Return parsed array
  return { lyrics, isLoading, error };
};