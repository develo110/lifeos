/**
 * Error tracking and logging utility
 * Requirements: 11.5, 11.6
 */

export interface ErrorLog {
  message: string;
  stack?: string;
  context?: Record<string, unknown>;
  timestamp: string;
  userAgent?: string;
  url?: string;
}

/**
 * Log error to monitoring service
 */
export function logError(error: Error, context?: Record<string, unknown>) {
  const errorLog: ErrorLog = {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
    url: typeof window !== 'undefined' ? window.location.href : undefined,
  };

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('[Error Tracking]', errorLog);
  }

  // Send to error tracking endpoint
  if (typeof window !== 'undefined') {
    fetch('/api/analytics/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(errorLog),
    }).catch((err) => {
      console.error('[Error Tracking] Failed to send error:', err);
    });
  }
}

/**
 * Initialize global error handlers
 */
export function initErrorTracking() {
  if (typeof window === 'undefined') return;

  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    logError(
      new Error(`Unhandled Promise Rejection: ${event.reason}`),
      { type: 'unhandledrejection' }
    );
  });

  // Handle global errors
  window.addEventListener('error', (event) => {
    logError(
      new Error(event.message),
      {
        type: 'error',
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
      }
    );
  });
}
