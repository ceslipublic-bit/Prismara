import React, { useMemo } from 'react';
import { useResponsive } from '@/hooks/useResponsive.js';

const WaveformVisualization = ({ currentTime, duration, isPlaying }) => {
  const { isMobile, isTablet } = useResponsive();
  
  const BARS_COUNT = isMobile ? 30 : isTablet ? 40 : 60;
  const heightClass = isMobile ? 'h-10' : isTablet ? 'h-14' : 'h-20';
  
  const bars = useMemo(() => {
    return Array.from({ length: BARS_COUNT }, (_, i) => {
      const height = 20 + (Math.sin(i * 0.5) * 20) + (Math.cos(i * 1.2) * 15) + (Math.random() * 10);
      const delay = (i % 5) * 0.15;
      return { height: Math.max(15, Math.min(100, height)), delay };
    });
  }, [BARS_COUNT]);

  const progressPercentage = duration > 0 ? currentTime / duration : 0;

  return (
    <div className={`w-full ${heightClass} flex items-end justify-between gap-[2px] sm:gap-1 px-2 will-change-transform`}>
      {bars.map((bar, index) => {
        const barProgress = index / BARS_COUNT;
        const isActive = barProgress <= progressPercentage;
        
        return (
          <div 
            key={index}
            className="flex-1 rounded-t-sm transition-colors duration-300 will-change-transform"
            style={{
              height: `${bar.height}%`,
              backgroundColor: isActive ? 'hsl(var(--waveform-active))' : 'hsl(var(--waveform-inactive))',
              opacity: isActive ? 1 : 0.5,
            }}
          >
            <div 
              className={`w-full h-full rounded-t-sm ${isPlaying ? 'animate-waveform' : 'animate-waveform-paused'}`}
              style={{
                animationDelay: `${bar.delay}s`,
                backgroundColor: 'inherit'
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default WaveformVisualization;