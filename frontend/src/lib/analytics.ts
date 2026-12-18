type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Sends a GA4 event. Events fired before gtag.js has loaded are queued on
 * `dataLayer` and processed once GA starts, so nothing is lost while analytics
 * is deferred. Safe to call on the server (no-op).
 */
export function trackEvent(name: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;

  try {
    window.dataLayer = window.dataLayer || [];
    // gtag.js only accepts `arguments` objects on the dataLayer, not plain arrays.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (function (..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    })("event", name, {
      page_path: window.location.pathname,
      ...params,
    });
  } catch {
    // Analytics must never break a conversion.
  }
}
