import React from 'react';
import { useResponsive } from '@/hooks/useResponsive.js';

const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds) || !isFinite(timeInSeconds)) return "0:00";
  const m = Math.floor(Math.abs(timeInSeconds) / 60);
  const s = Math.floor(Math.abs(timeInSeconds) % 60);
  const sign = timeInSeconds < 0 ? "-" : "";
  return `${sign}${m}:${s.toString().padStart(2, '0')}`;
};

const TimeDisplay = ({ currentTime, duration }) => {
  const { isMobile, isTablet } = useResponsive();
  const safeDuration = duration || 0;
  const remaining = safeDuration - currentTime;

  const fontSizeClass = isMobile ? 'text-[10px]' : isTablet ? 'text-xs' : 'text-sm';

  if (isMobile) {
    return (
      <div className={`flex items-center justify-between w-full ${fontSizeClass} font-mono tracking-wider text-muted-foreground/80 px-1`}>
        <span className="text-foreground font-medium">{formatTime(currentTime)}</span>
        <span>{formatTime(safeDuration)}</span>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-2 ${fontSizeClass} font-mono tracking-wider text-muted-foreground/80`}>
      <span className="text-foreground font-medium">{formatTime(currentTime)}</span>
      <span className="opacity-50">/</span>
      <span>{formatTime(-remaining)}</span>
      <span className="opacity-50">/</span>
      <span>{formatTime(safeDuration)}</span>
    </div>
  );
};

export default TimeDisplay;