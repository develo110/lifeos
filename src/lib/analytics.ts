/**
 * Analytics tracking utility for Google Analytics 4
 * Requirements: 11.1
 */

// Extend Window interface to include gtag
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

/**
 * Initialize Google Analytics
 */
export function initGA() {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') {
    return;
  }

  // Load gtag.js script
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
  });
}

/**
 * Track page view
 */
export function trackPageView(url: string) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    return;
  }

  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: url,
  });
}

/**
 * Track conversion event
 */
export interface ConversionEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  metadata?: Record<string, unknown>;
}

export function trackConversion(event: ConversionEvent) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics] Conversion:', event);
    }
    return;
  }

  window.gtag('event', event.action, {
    event_category: event.category,
    event_label: event.label,
    value: event.value,
    ...event.metadata,
  });
}

/**
 * Track form submission
 */
export function trackFormSubmission(formName: string, success: boolean) {
  trackConversion({
    action: 'form_submission',
    category: 'engagement',
    label: formName,
    value: success ? 1 : 0,
    metadata: {
      form_name: formName,
      success,
    },
  });
}

/**
 * Track CTA click
 */
export function trackCTAClick(ctaText: string, destination: string) {
  trackConversion({
    action: 'cta_click',
    category: 'engagement',
    label: ctaText,
    metadata: {
      cta_text: ctaText,
      destination,
    },
  });
}

/**
 * Track calendar booking
 */
export function trackCalendarBooking(source: string) {
  trackConversion({
    action: 'calendar_booking',
    category: 'conversion',
    label: source,
    value: 1,
    metadata: {
      source,
    },
  });
}

/**
 * Track WhatsApp click
 */
export function trackWhatsAppClick(source: string) {
  trackConversion({
    action: 'whatsapp_click',
    category: 'engagement',
    label: source,
    metadata: {
      source,
    },
  });
}

/**
 * Track email click
 */
export function trackEmailClick(source: string) {
  trackConversion({
    action: 'email_click',
    category: 'engagement',
    label: source,
    metadata: {
      source,
    },
  });
}

/**
 * Track section view (scroll tracking)
 */
export function trackSectionView(sectionName: string) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    return;
  }

  window.gtag('event', 'section_view', {
    event_category: 'engagement',
    event_label: sectionName,
    section_name: sectionName,
  });
}

/**
 * Track user engagement time
 */
export function trackEngagementTime(sectionName: string, timeInSeconds: number) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    return;
  }

  window.gtag('event', 'user_engagement', {
    event_category: 'engagement',
    event_label: sectionName,
    value: timeInSeconds,
    section_name: sectionName,
    engagement_time_msec: timeInSeconds * 1000,
  });
}

/**
 * Track custom event
 */
export function trackCustomEvent(
  eventName: string,
  params?: Record<string, unknown>
) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics] Custom Event:', eventName, params);
    }
    return;
  }

  window.gtag('event', eventName, params);
}
