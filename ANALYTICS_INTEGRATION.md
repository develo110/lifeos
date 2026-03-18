# Analytics Integration Guide

This guide shows how to integrate analytics tracking into your components.

## Requirements

- **Requirement 11.1**: Track conversion events, page views, and user engagement

## Setup

### 1. Environment Variables

Add your Google Analytics Measurement ID to `.env.local`:

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 2. Verify Installation

The following components are already installed in the layout:
- `GoogleAnalytics` - Initializes GA4 and tracks page views
- `WebVitalsTracker` - Tracks Core Web Vitals metrics

## Tracking Events

### Form Submissions

```typescript
import { trackFormSubmission } from '@/lib/analytics';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    // Submit form
    await submitForm(formData);
    
    // Track successful submission
    trackFormSubmission('contact_form', true);
    
  } catch (error) {
    // Track failed submission
    trackFormSubmission('contact_form', false);
  }
};
```

### CTA Clicks

```typescript
import { trackCTAClick } from '@/lib/analytics';

const handleCTAClick = () => {
  trackCTAClick('Book a Free Consultation', '#contact');
  // Navigate to destination
  router.push('#contact');
};
```

### Calendar Bookings

```typescript
import { trackCalendarBooking } from '@/lib/analytics';

const handleCalendarClick = () => {
  trackCalendarBooking('contact_section');
  // Open calendar
  window.open(calendlyUrl, '_blank');
};
```

### WhatsApp Clicks

```typescript
import { trackWhatsAppClick } from '@/lib/analytics';

const handleWhatsAppClick = () => {
  trackWhatsAppClick('contact_section');
  // Open WhatsApp
  window.open(whatsappUrl, '_blank');
};
```

### Email Clicks

```typescript
import { trackEmailClick } from '@/lib/analytics';

const handleEmailClick = () => {
  trackEmailClick('contact_section');
  // Open email client
  window.location.href = `mailto:${email}`;
};
```

## Section Visibility Tracking

Use the `useSectionTracking` hook to automatically track when sections become visible:

```typescript
import { useSectionTracking } from '@/lib/hooks/useAnalytics';

export function MySection() {
  const sectionRef = useSectionTracking('my_section', 0.5);
  
  return (
    <section ref={sectionRef}>
      {/* Section content */}
    </section>
  );
}
```

This automatically tracks:
- When the section becomes visible (50% threshold)
- How long users spend viewing the section

## Custom Events

Track custom events with specific parameters:

```typescript
import { trackCustomEvent } from '@/lib/analytics';

trackCustomEvent('video_play', {
  video_title: 'Testimonial Video',
  video_duration: 120,
  section: 'testimonials',
});
```

## Conversion Tracking

Track key conversion events:

```typescript
import { trackConversion } from '@/lib/analytics';

trackConversion({
  action: 'purchase',
  category: 'ecommerce',
  label: 'Premium Package',
  value: 5000,
  metadata: {
    currency: 'USD',
    transaction_id: 'TXN-12345',
  },
});
```

## Example: Contact Form with Analytics

```typescript
'use client';

import { useState } from 'react';
import { trackFormSubmission, trackCTAClick } from '@/lib/analytics';
import { useSectionTracking } from '@/lib/hooks/useAnalytics';

export function Contact() {
  const sectionRef = useSectionTracking('contact', 0.5);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        trackFormSubmission('contact_form', true);
        alert('Message sent successfully!');
      } else {
        trackFormSubmission('contact_form', false);
        alert('Failed to send message');
      }
    } catch (error) {
      trackFormSubmission('contact_form', false);
      console.error('Error:', error);
    }
  };
  
  const handleWhatsAppClick = () => {
    trackCTAClick('WhatsApp Contact', 'whatsapp');
    window.open('https://wa.me/1234567890', '_blank');
  };
  
  return (
    <section ref={sectionRef} id="contact">
      <h2>Contact Us</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Name"
        />
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="Email"
        />
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Message"
        />
        <button type="submit">Send Message</button>
      </form>
      
      <button onClick={handleWhatsAppClick}>
        Contact via WhatsApp
      </button>
    </section>
  );
}
```

## Testing Analytics

### Development Mode

In development, analytics events are logged to the console:

```
[Analytics] Conversion: { action: 'form_submission', category: 'engagement', ... }
```

### Production Mode

In production, events are sent to Google Analytics 4.

### Verify Tracking

1. Open Google Analytics 4 dashboard
2. Go to Reports > Realtime
3. Trigger events on your site
4. Verify events appear in realtime report

## Analytics Dashboard

Key metrics to monitor:

### Conversion Events
- Form submissions
- CTA clicks
- Calendar bookings
- WhatsApp/Email clicks

### Engagement Metrics
- Section views
- Time spent per section
- Scroll depth
- Page views

### Performance Metrics
- Core Web Vitals (LCP, INP, CLS)
- Page load times
- Error rates

## Best Practices

1. **Track Key Actions**: Focus on conversion events and user engagement
2. **Use Descriptive Labels**: Make event names clear and consistent
3. **Include Context**: Add metadata to understand user behavior
4. **Test Thoroughly**: Verify tracking in development before deploying
5. **Monitor Regularly**: Review analytics data to optimize user experience
6. **Privacy Compliance**: Ensure tracking complies with GDPR/CCPA requirements

## Privacy Considerations

- Add cookie consent banner if required by your jurisdiction
- Update privacy policy to mention analytics tracking
- Provide opt-out mechanism for users
- Anonymize IP addresses if needed

## Troubleshooting

### Events Not Appearing

1. Check `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set correctly
2. Verify GA4 property is active
3. Check browser console for errors
4. Ensure ad blockers are disabled during testing

### Duplicate Events

1. Verify components aren't mounted multiple times
2. Check for duplicate tracking calls
3. Use `useEffect` dependencies correctly

### Missing Page Views

1. Verify `GoogleAnalytics` component is in layout
2. Check Next.js routing is working correctly
3. Ensure `usePathname` and `useSearchParams` are available
