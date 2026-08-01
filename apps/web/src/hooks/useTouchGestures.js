import { useEffect, useRef } from 'react';

export function useSwipe(onSwipeLeft, onSwipeRight, threshold = 50) {
  const touchStart = useRef(null);
  const touchEnd = useRef(null);

  useEffect(() => {
    const handleTouchStart = (e) => {
      touchEnd.current = null;
      touchStart.current = e.targetTouches[0].clientX;
    };

    const handleTouchMove = (e) => {
      touchEnd.current = e.targetTouches[0].clientX;
    };

    const handleTouchEnd = () => {
      if (!touchStart.current || !touchEnd.current) return;
      
      const distance = touchStart.current - touchEnd.current;
      const isLeftSwipe = distance > threshold;
      const isRightSwipe = distance < -threshold;

      if (isLeftSwipe && onSwipeLeft) {
        onSwipeLeft();
      }
      if (isRightSwipe && onSwipeRight) {
        onSwipeRight();
      }
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSwipeLeft, onSwipeRight, threshold]);
}

export function useLongPress(onLongPress, duration = 500) {
  const timerRef = useRef(null);

  const start = () => {
    timerRef.current = setTimeout(() => {
      if (onLongPress) onLongPress();
    }, duration);
  };

  const clear = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  return {
    onMouseDown: start,
    onMouseUp: clear,
    onMouseLeave: clear,
    onTouchStart: start,
    onTouchEnd: clear,
  };
}

export function useTapCount(onSingleTap, onDoubleTap, delay = 300) {
  const tapCount = useRef(0);
  const timerRef = useRef(null);

  const handleTap = () => {
    tapCount.current += 1;

    if (tapCount.current === 1) {
      timerRef.current = setTimeout(() => {
        if (onSingleTap) onSingleTap();
        tapCount.current = 0;
      }, delay);
    } else if (tapCount.current === 2) {
      clearTimeout(timerRef.current);
      if (onDoubleTap) onDoubleTap();
      tapCount.current = 0;
    }
  };

  return handleTap;
}