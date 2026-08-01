import { useState, useEffect } from 'react';

export function useResponsive() {
  const [screenSize, setScreenSize] = useState('desktop');
  const [orientation, setOrientation] = useState('landscape');

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenSize('mobile');
      } else if (width < 1024) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
      
      setOrientation(window.innerHeight > window.innerWidth ? 'portrait' : 'landscape');
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return {
    isMobile: screenSize === 'mobile',
    isTablet: screenSize === 'tablet',
    isDesktop: screenSize === 'desktop',
    screenSize,
    orientation
  };
}

export const useIsMobile = () => useResponsive().isMobile;
export const useIsTablet = () => useResponsive().isTablet;
export const useIsDesktop = () => useResponsive().isDesktop;
export const useScreenSize = () => useResponsive().screenSize;
export const useOrientation = () => useResponsive().orientation;