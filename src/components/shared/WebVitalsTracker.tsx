/**
 * Web Vitals Tracker Component
 * Initializes Web Vitals tracking on the client side
 * Requirements: 11.5, 11.6
 */

'use client';

import { useEffect } from 'react';
import { initWebVitals } from '@/lib/web-vitals';
import { initErrorTracking } from '@/lib/error-tracking';

export function WebVitalsTracker() {
  useEffect(() => {
    // Initialize Web Vitals tracking once on mount
    initWebVitals();
    
    // Initialize error tracking
    initErrorTracking();
  }, []);

  // This component doesn't render anything
  return null;
}
