# Performance Optimization Guide

This document outlines the performance optimizations implemented in the freelancer website and how to monitor and maintain them.

## Requirements

- **Requirement 11.5**: Website responds quickly with no noticeable lag
- **Requirement 11.6**: Website loads all content within 3 seconds on standard internet connections

## Implemented Optimizations

### 1. Web Vitals Tracking

**Location**: `src/lib/web-vitals.ts`, `src/components/shared/WebVitalsTracker.tsx`

Tracks Core Web Vitals metrics:
- **LCP (Largest Contentful Paint)**: Target < 2.5s
- **INP (Interaction to Next Paint)**: Target < 200ms
- **CLS (Cumulative Layout Shift)**: Target < 0.1
- **FCP (First Contentful Paint)**: Target < 1.8s
- **TTFB (Time to First Byte)**: Target < 800ms

Metrics are automatically sent to `/api/analytics/vitals` for monitoring.

### 2. Error Tracking

**Location**: `src/lib/error-tracking.ts`

Captures and logs:
- Unhandled promise rejections
- Global JavaScript errors
- Custom error events

Errors are sent to `/api/analytics/errors` for monitoring.

### 3. Image Optimization

**Configuration**: `next.config.ts`

- Automatic WebP and AVIF format conversion
- Responsive image sizes for different devices
- 1-year cache TTL for optimized images
- Lazy loading for below-the-fold images

### 4. Code Splitting and Lazy Loading

**Implementation**: `src/app/page-optimized.tsx`

- Hero section loaded immediately (above the fold)
- All other sections lazy loaded with `next/dynamic`
- Loading states for better UX during code splitting

### 5. Bundle Optimization

**Configuration**: `next.config.ts`, `next.config.bundle-analyzer.ts`

- CSS optimization enabled
- Console logs removed in production (except errors/warnings)
- Package imports optimized
- Compression enabled
- Static assets cached for 1 year

### 6. Caching Strategy

**Headers Configuration**: `next.config.ts`

- Page content: 1 hour cache with 24-hour stale-while-revalidate
- Static assets: 1 year immutable cache
- Security headers included

## Monitoring Performance

### Lighthouse CI

Run Lighthouse audits locally:

```bash
npm run lighthouse        # Desktop audit
npm run lighthouse:mobile # Mobile audit
```

**Configuration**: `lighthouserc.json`

Target scores:
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

### Bundle Analysis

Analyze bundle sizes:

```bash
npm run analyze          # Full analysis
npm run analyze:server   # Server bundle only
npm run analyze:browser  # Browser bundle only
```

This generates interactive visualizations of your bundle composition.

### Web Vitals Dashboard

Monitor real user metrics:
1. Check browser console in development for Web Vitals logs
2. In production, integrate with analytics service (Google Analytics, Vercel Analytics, etc.)
3. Review `/api/analytics/vitals` endpoint logs

## Performance Budget

Target metrics for production:
- **Total Bundle Size**: < 200KB (gzipped)
- **First Load JS**: < 150KB
- **Page Load Time**: < 3 seconds
- **LCP**: < 2.5 seconds
- **CLS**: < 0.1
- **INP**: < 200ms

## Optimization Checklist

- [ ] Images are optimized and use Next.js Image component
- [ ] Below-the-fold components are lazy loaded
- [ ] Bundle size is under 200KB (gzipped)
- [ ] Lighthouse score > 90 for all categories
- [ ] Web Vitals meet target thresholds
- [ ] Caching headers are properly configured
- [ ] Error tracking is enabled
- [ ] Analytics tracking is configured

## Troubleshooting

### Slow Page Load

1. Run bundle analyzer: `npm run analyze`
2. Check for large dependencies
3. Ensure images are optimized
4. Verify lazy loading is working

### Poor Web Vitals

1. Check LCP: Optimize hero image and above-the-fold content
2. Check CLS: Ensure images have width/height attributes
3. Check INP: Reduce JavaScript execution time

### High Bundle Size

1. Run bundle analyzer to identify large packages
2. Consider code splitting for large components
3. Remove unused dependencies
4. Use dynamic imports for heavy libraries

## Integration with Monitoring Services

### Google Analytics 4

Update `src/lib/web-vitals.ts`:
```typescript
// In sendToAnalytics function
if (typeof gtag !== 'undefined') {
  gtag('event', 'web_vitals', metric);
}
```

### Vercel Analytics

Install: `npm install @vercel/analytics`

Update `src/app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

// Add to layout
<Analytics />
```

### Sentry Error Tracking

Install: `npm install @sentry/nextjs`

Update `src/lib/error-tracking.ts`:
```typescript
import * as Sentry from '@sentry/nextjs';

// In logError function
Sentry.captureException(error);
```

## Continuous Monitoring

1. Set up automated Lighthouse CI in your deployment pipeline
2. Monitor Web Vitals in production with real user data
3. Review error logs regularly
4. Run bundle analysis before major releases
5. Set up alerts for performance regressions
