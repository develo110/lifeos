/**
 * Analytics hooks for tracking user interactions
 * Requirements: 11.1
 */

'use client';

import { useEffect, useRef } from 'react';
import { trackSectionView, trackEngagementTime } from '@/lib/analytics';

/**
 * Hook to track when a section becomes visible
 */
export function useSectionTracking(sectionName: string, threshold = 0.5) {
  const sectionRef = useRef<HTMLElement>(null);
  const hasTracked = useRef(false);
  const startTime = useRef<number>(0);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTracked.current) {
            // Track section view
            trackSectionView(sectionName);
            hasTracked.current = true;
            startTime.current = Date.now();
          } else if (!entry.isIntersecting && startTime.current > 0) {
            // Track engagement time when leaving section
            const timeInSeconds = Math.floor((Date.now() - startTime.current) / 1000);
            if (timeInSeconds > 0) {
              trackEngagementTime(sectionName, timeInSeconds);
            }
            startTime.current = 0;
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      
      // Track final engagement time on unmount
      if (startTime.current > 0) {
        const timeInSeconds = Math.floor((Date.now() - startTime.current) / 1000);
        if (timeInSeconds > 0) {
          trackEngagementTime(sectionName, timeInSeconds);
        }
      }
    };
  }, [sectionName, threshold]);

  return sectionRef;
}
