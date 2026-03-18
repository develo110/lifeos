/**
 * API endpoint for receiving error logs
 * Requirements: 11.5, 11.6
 */

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const errorLog = await request.json();

    // Validate error data
    if (!errorLog.message) {
      return NextResponse.json(
        { error: 'Invalid error data' },
        { status: 400 }
      );
    }

    // Log error (in production, send to error tracking service)
    console.error('[Error Log]', {
      message: errorLog.message,
      stack: errorLog.stack,
      context: errorLog.context,
      timestamp: errorLog.timestamp,
      url: errorLog.url,
    });

    // TODO: Send to error tracking service (e.g., Sentry, LogRocket, etc.)
    // Example integrations:
    // - Sentry: Sentry.captureException(new Error(errorLog.message))
    // - LogRocket: LogRocket.captureException(new Error(errorLog.message))
    // - Custom logging service: await logToService(errorLog)

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('[Error API] Error processing error log:', error);
    return NextResponse.json(
      { error: 'Failed to process error log' },
      { status: 500 }
    );
  }
}
