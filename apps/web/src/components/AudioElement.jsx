import React, { useRef, useEffect } from 'react';

const AudioElement = ({ src, isPlaying, currentTime, onTimeUpdate, onDurationChange, onEnded }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current || !src) return;
    
    const playAudio = async () => {
      try {
        if (isPlaying) {
          console.log('[AudioElement] Playing audio');
          await audioRef.current.play();
        } else {
          console.log('[AudioElement] Pausing audio');
          audioRef.current.pause();
        }
      } catch (err) {
        console.error("[AudioElement] Playback error:", err);
      }
    };

    playAudio();
  }, [isPlaying, src]);

  return (
    <audio
      id="global-audio-element"
      ref={audioRef}
      src={src}
      onTimeUpdate={(e) => onTimeUpdate(e.target.currentTime)}
      onLoadedMetadata={(e) => onDurationChange(e.target.duration)}
      onEnded={() => {
        console.log('[AudioElement] Track ended');
        onEnded();
      }}
      className="hidden"
      crossOrigin="anonymous"
    />
  );
};

export default AudioElement;