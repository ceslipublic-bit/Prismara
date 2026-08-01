import React, { useState, useRef, useEffect } from 'react';
import { useResponsive } from '@/hooks/useResponsive.js';

const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds) || !isFinite(timeInSeconds)) return "0:00";
  const m = Math.floor(timeInSeconds / 60);
  const s = Math.floor(timeInSeconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const ProgressBar = ({ currentTime, duration, onSeek, compact = false }) => {
  const { isMobile } = useResponsive();
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);
  const [hoverProgress, setHoverProgress] = useState(null);
  const trackRef = useRef(null);

  const safeDuration = duration || 1;
  const displayProgress = isDragging ? dragProgress : (currentTime / safeDuration);
  const percentage = Math.max(0, Math.min(1, displayProgress)) * 100;

  const calculateProgressFromEvent = (e) => {
    if (!trackRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    return Math.max(0, Math.min(1, x / rect.width));
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    const newProgress = calculateProgressFromEvent(e);
    setDragProgress(newProgress);
  };

  const handlePointerMove = (e) => {
    if (isDragging) {
      const newProgress = calculateProgressFromEvent(e);
      setDragProgress(newProgress);
    } else if (trackRef.current && !isMobile) {
      const newProgress = calculateProgressFromEvent(e);
      setHoverProgress(newProgress);
    }
  };

  const handlePointerUp = (e) => {
    if (isDragging) {
      setIsDragging(false);
      const finalProgress = calculateProgressFromEvent(e);
      onSeek(finalProgress * safeDuration);
    }
  };

  const handlePointerLeave = () => {
    setHoverProgress(null);
    if (isDragging) {
      setIsDragging(false);
      onSeek(dragProgress * safeDuration);
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('touchend', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove);
    } else {
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
    }
    return () => {
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
    };
  }, [isDragging, dragProgress, safeDuration, onSeek]);

  if (compact) {
    return (
      <div 
        ref={trackRef}
        className="h-1.5 absolute top-0 left-0 bg-secondary/20 w-full cursor-pointer group touch-none"
        onPointerDown={handlePointerDown}
        onTouchStart={handlePointerDown}
      >
        <div 
          className="h-full bg-primary relative group-hover:bg-primary/80 transition-colors will-change-transform"
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  }

  return (
    <div 
      className={`relative w-full ${isMobile ? 'py-6' : 'py-4'} cursor-pointer group touch-none select-none`}
      ref={trackRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    >
      {hoverProgress !== null && !isDragging && !isMobile && (
        <div 
          className="absolute -top-6 transform -translate-x-1/2 bg-popover text-popover-foreground text-[10px] font-mono px-2 py-1 rounded shadow-lg pointer-events-none z-10"
          style={{ left: `${hoverProgress * 100}%` }}
        >
          {formatTime(hoverProgress * safeDuration)}
        </div>
      )}

      <div className={`w-full bg-card rounded-full overflow-hidden relative ${isMobile ? 'h-3' : 'h-2'}`}>
        {hoverProgress !== null && !isDragging && !isMobile && (
          <div 
            className="absolute top-0 left-0 h-full bg-white/10 transition-all duration-75"
            style={{ width: `${hoverProgress * 100}%` }}
          />
        )}
        
        <div 
          className={`absolute top-0 left-0 h-full bg-primary ${isDragging ? 'transition-none' : 'transition-all duration-100 ease-linear'} will-change-transform`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div 
        className={`absolute top-1/2 -translate-y-1/2 -ml-3 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center ${isDragging ? 'scale-125 progress-glow-active transition-none' : 'scale-0 group-hover:scale-100 transition-transform duration-200'} will-change-transform`}
        style={{ left: `${percentage}%` }}
      >
        <div className="w-2 h-2 bg-primary rounded-full" />
      </div>
    </div>
  );
};

export default ProgressBar;