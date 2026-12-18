"use client";

import Script from "next/script";
import { Suspense, useEffect, useState } from "react";
import GoogleAnalyticsPageView from "@/components/GoogleAnalyticsPageView";

// Without a fallback, GA only loads after the first scroll/click/keypress, so
// visitors who land and leave without interacting are never counted (organic
// search users showed up as 0 in GA). Default to 3s; set the env var to 0 to
// restore interaction-only loading.
const ANALYTICS_FALLBACK_DELAY_MS = Number(
  process.env.NEXT_PUBLIC_ANALYTICS_FALLBACK_MS ?? "3000"
);
const HAS_ANALYTICS_FALLBACK_DELAY =
  Number.isFinite(ANALYTICS_FALLBACK_DELAY_MS) && ANALYTICS_FALLBACK_DELAY_MS > 0;

export type DeferredAnalyticsProps = {
  gaId: string;
  nonce?: string;
};

export function DeferredAnalytics({ gaId, nonce }: DeferredAnalyticsProps) {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    if (!gaId || isEnabled) return;

    const enableAnalytics = () => {
      setIsEnabled(true);
    };

    const interactionEvents: Array<keyof WindowEventMap> = [
      "pointerdown",
      "keydown",
      "touchstart",
      "wheel",
      "scroll",
    ];

    for (const eventName of interactionEvents) {
      window.addEventListener(eventName, enableAnalytics, { once: true });
    }

    const timeoutId = HAS_ANALYTICS_FALLBACK_DELAY
      ? window.setTimeout(enableAnalytics, ANALYTICS_FALLBACK_DELAY_MS)
      : null;

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }

      for (const eventName of interactionEvents) {
        window.removeEventListener(eventName, enableAnalytics);
      }
    };
  }, [gaId, isEnabled]);

  if (!isEnabled || !gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
        nonce={nonce}
      />
      <Script id="ga-gtag" strategy="afterInteractive" nonce={nonce}>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });`}
      </Script>
      <Suspense fallback={null}>
        <GoogleAnalyticsPageView gaId={gaId} />
      </Suspense>
    </>
  );
}