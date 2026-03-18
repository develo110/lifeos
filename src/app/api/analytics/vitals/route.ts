/**
 * API endpoint for receiving Web Vitals metrics
 * Requirements: 11.5, 11.6
 */

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const metric = await request.json();

    // Validate metric data
    if (!metric.name || typeof metric.value !== 'number') {
      return NextResponse.json(
        { error: 'Invalid metric data' },
        { status: 400 }
      );
    }

    // Log metric (in production, send to monitoring service)
    console.log('[Web Vitals Metric]', {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      timestamp: new Date().toISOString(),
    });

    // TODO: Send to monitoring service (e.g., Google Analytics, Vercel Analytics, etc.)
    // Example integrations:
    // - Google Analytics 4: gtag('event', 'web_vitals', metric)
    // - Vercel Analytics: track('web_vitals', metric)
    // - Custom logging service: await logToService(metric)

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('[Web Vitals API] Error processing metric:', error);
    return NextResponse.json(
      { error: 'Failed to process metric' },
      { status: 500 }
    );
  }
}
