import { useState, useEffect } from 'react';

export function useLyricsSync(lyricsString, currentTime) {
  const [parsedLyrics, setParsedLyrics] = useState([]);
  const [currentLyricIndex, setCurrentLyricIndex] = useState(-1);

  useEffect(() => {
    if (!lyricsString || typeof lyricsString !== 'string') {
      setParsedLyrics([]);
      return;
    }

    const lines = lyricsString.split('\n');
    const parsed = [];
    // Matches standard LRC time tags like [01:23.45] or [01:23]
    const timeRegex = /\[(\d{2}):(\d{2}(?:\.\d{1,3})?)\]/;

    lines.forEach(line => {
      const match = timeRegex.exec(line);
      if (match) {
        const minutes = parseInt(match[1], 10);
        const seconds = parseFloat(match[2]);
        const time = minutes * 60 + seconds;
        const text = line.replace(timeRegex, '').trim();
        
        if (text) {
          parsed.push({ 
            time, 
            text, 
            timestamp: match[0].replace(/[\[\]]/g, '') 
          });
        }
      }
    });

    setParsedLyrics(parsed);
  }, [lyricsString]);

  useEffect(() => {
    if (!parsedLyrics.length) {
      setCurrentLyricIndex(-1);
      return;
    }

    let activeIndex = -1;
    for (let i = 0; i < parsedLyrics.length; i++) {
      if (currentTime >= parsedLyrics[i].time) {
        activeIndex = i;
      } else {
        break;
      }
    }
    setCurrentLyricIndex(activeIndex);
  }, [currentTime, parsedLyrics]);

  const currentLine = currentLyricIndex >= 0 ? parsedLyrics[currentLyricIndex] : null;
  const nextLines = parsedLyrics.slice(currentLyricIndex + 1, currentLyricIndex + 4);

  return { parsedLyrics, currentLyricIndex, currentLine, nextLines };
}

export default useLyricsSync;