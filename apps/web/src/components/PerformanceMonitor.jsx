import React, { useEffect } from 'react';
import { onCLS, onFCP, onLCP, onTTFB } from 'web-vitals';

const PerformanceMonitor = () => {
  useEffect(() => {
    if (import.meta.env.MODE === 'development') {
      const logMetric = (metric) => {
        console.log(`[Performance] ${metric.name}:`, Math.round(metric.value));
        if (metric.name === 'LCP' && metric.value > 2500) {
          console.warn('LCP is above 2.5s target!');
        }
        if (metric.name === 'CLS' && metric.value > 0.1) {
          console.warn('CLS is above 0.1 target!');
        }
      };

      onCLS(logMetric);
      onFCP(logMetric);
      onLCP(logMetric);
      onTTFB(logMetric);

      // Custom markers
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.log(`[Marker] ${entry.name}:`, Math.round(entry.startTime));
        }
      });
      observer.observe({ entryTypes: ['mark', 'measure'] });

      return () => observer.disconnect();
    }
  }, []);

  return null;
};

export default React.memo(PerformanceMonitor);