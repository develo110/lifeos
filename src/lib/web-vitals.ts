/**
 * Web Vitals tracking utility
 * Tracks Core Web Vitals (LCP, FID, CLS) and other performance metrics
 * Requirements: 11.5, 11.6
 */

import { onCLS, onFCP, onINP, onLCP, onTTFB, Metric } from 'web-vitals';

// Performance thresholds based on requirements
const THRESHOLDS = {
  LCP: 2500, // Largest Contentful Paint < 2.5s
  INP: 200,  // Interaction to Next Paint < 200ms
  CLS: 0.1,  // Cumulative Layout Shift < 0.1
  FCP: 1800, // First Contentful Paint < 1.8s
  TTFB: 800, // Time to First Byte < 800ms
};

export interface WebVitalsMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
  navigationType: string;
}

/**
 * Send metric to analytics endpoint
 */
function sendToAnalytics(metric: WebVitalsMetric) {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Web Vitals]', metric);
  }

  // Send to analytics endpoint
  const body = JSON.stringify(metric);
  const url = '/api/analytics/vitals';

  // Use sendBeacon if available, fallback to fetch
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, body);
  } else {
    fetch(url, {
      body,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
    }).catch((error) => {
      console.error('[Web Vitals] Failed to send metric:', error);
    });
  }
}

/**
 * Get rating based on metric value and thresholds
 */
function getRating(name: string, value: number): 'good' | 'needs-improvement' | 'poor' {
  const threshold = THRESHOLDS[name as keyof typeof THRESHOLDS];
  if (!threshold) return 'good';

  if (name === 'CLS') {
    if (value <= 0.1) return 'good';
    if (value <= 0.25) return 'needs-improvement';
    return 'poor';
  }

  if (value <= threshold) return 'good';
  if (value <= threshold * 1.5) return 'needs-improvement';
  return 'poor';
}

/**
 * Transform web-vitals Metric to our WebVitalsMetric format
 */
function transformMetric(metric: Metric): WebVitalsMetric {
  return {
    name: metric.name,
    value: metric.value,
    rating: getRating(metric.name, metric.value),
    delta: metric.delta,
    id: metric.id,
    navigationType: metric.navigationType,
  };
}

/**
 * Initialize Web Vitals tracking
 * Call this once when the app loads
 */
export function initWebVitals() {
  try {
    // Track Largest Contentful Paint
    onLCP((metric: Metric) => {
      sendToAnalytics(transformMetric(metric));
    });

    // Track Cumulative Layout Shift
    onCLS((metric: Metric) => {
      sendToAnalytics(transformMetric(metric));
    });

    // Track First Contentful Paint
    onFCP((metric: Metric) => {
      sendToAnalytics(transformMetric(metric));
    });

    // Track Time to First Byte
    onTTFB((metric: Metric) => {
      sendToAnalytics(transformMetric(metric));
    });

    // Track Interaction to Next Paint (replaces FID in newer browsers)
    onINP((metric: Metric) => {
      sendToAnalytics(transformMetric(metric));
    });
  } catch (error) {
    console.error('[Web Vitals] Failed to initialize:', error);
  }
}

/**
 * Report custom performance metric
 */
export function reportCustomMetric(name: string, value: number, metadata?: Record<string, unknown>) {
  const metric: WebVitalsMetric = {
    name,
    value,
    rating: 'good',
    delta: value,
    id: `custom-${Date.now()}`,
    navigationType: 'navigate',
  };

  sendToAnalytics({ ...metric, ...metadata });
}
