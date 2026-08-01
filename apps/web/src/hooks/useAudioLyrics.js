import { useMemo, useState, useEffect } from 'react';

export const useAudioLyrics = (lyricsStr, currentTime) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);

  const { parsedLyrics, isSynced } = useMemo(() => {
    if (!lyricsStr || typeof lyricsStr !== 'string') {
      return { parsedLyrics: [], isSynced: false };
    }

    const lines = lyricsStr.split(/\r?\n/);
    const regex = /\[(\d{2,}):(\d{2}(?:\.\d{1,3})?)\]\s*(.*)/;
    const parsed = [];
    let hasTimestamps = false;

    lines.forEach((line) => {
      const match = line.match(regex);
      if (match) {
        hasTimestamps = true;
        const minutes = parseInt(match[1], 10);
        const seconds = parseFloat(match[2]);
        const text = match[3].trim();
        parsed.push({ time: minutes * 60 + seconds, text });
      } else if (line.trim()) {
        // Keep non-timestamped lines just in case it's a plain text lyrics file
        parsed.push({ time: -1, text: line.trim() });
      }
    });

    if (hasTimestamps) {
      // Filter out any lines that didn't have timestamps if we are in synced mode
      return {
        parsedLyrics: parsed.filter(l => l.time !== -1).sort((a, b) => a.time - b.time),
        isSynced: true
      };
    }

    // If no timestamps were found at all, treat as plain text lyrics
    return { 
      parsedLyrics: parsed, 
      isSynced: false 
    };
  }, [lyricsStr]);

  useEffect(() => {
    if (!isSynced || parsedLyrics.length === 0) {
      setCurrentLineIndex(-1);
      return;
    }

    let newIndex = -1;
    for (let i = 0; i < parsedLyrics.length; i++) {
      if (currentTime >= parsedLyrics[i].time) {
        newIndex = i;
      } else {
        break;
      }
    }

    setCurrentLineIndex(newIndex);
  }, [currentTime, parsedLyrics, isSynced]);

  return {
    lyrics: parsedLyrics,
    currentLineIndex,
    hasLyrics: parsedLyrics.length > 0,
    isSynced
  };
};