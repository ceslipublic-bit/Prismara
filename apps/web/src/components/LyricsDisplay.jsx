import React, { useEffect, useRef } from 'react';

const LyricsDisplay = ({ lyrics, currentTime }) => {
  const containerRef = useRef(null);
  const activeLineRef = useRef(null);

  // Find current line index based on currentTime
  let activeIndex = -1;
  if (lyrics && lyrics.length > 0 && lyrics[0].time !== null) {
    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime >= lyrics[i].time) {
        activeIndex = i;
      } else {
        break;
      }
    }
  }

  useEffect(() => {
    if (activeIndex !== -1) {
      console.log(`[LyricsDisplay] currentLineIndex changed to: ${activeIndex}`);
    }
    
    // Auto-scroll to current line with smooth behavior
    if (activeLineRef.current && containerRef.current) {
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeIndex]);

  // Show 'No lyrics available' gracefully
  if (!lyrics || lyrics.length === 0) {
    return (
      <div className="flex items-center justify-center h-full p-8 text-center text-muted-foreground font-medium">
        No lyrics available
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className="lyrics-display-scroll h-full overflow-y-auto p-6 md:p-10 space-y-6 bg-card/40 backdrop-blur-md rounded-2xl border border-border/50 shadow-inner relative"
    >
      {lyrics.map((line, i) => {
        const isCurrent = i === activeIndex;
        const isPlainText = line.time === null;

        return (
          <div 
            key={i} 
            ref={isCurrent ? activeLineRef : null}
            className={`text-xl md:text-2xl lg:text-3xl transition-all duration-300 ease-out ${
              isCurrent && !isPlainText
                ? 'text-primary font-bold scale-[1.02] origin-left opacity-100' 
                : 'text-foreground/50 hover:text-foreground/80 opacity-80'
            } ${isPlainText ? 'text-center' : ''}`}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};

export default LyricsDisplay;