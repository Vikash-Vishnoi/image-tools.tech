"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";

type ContinueToolsPrefetchProps = {
  hrefs: string[];
  rootMargin?: string;
};

const prefetchedRoutes = new Set<string>();
const PREFETCH_LIMIT = 4;

function runWhenIdle(work: () => void): () => void {
  if (typeof window === "undefined") {
    work();
    return () => {};
  }

  const browser = window as Window & {
    requestIdleCallback?: (cb: IdleRequestCallback, options?: IdleRequestOptions) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof browser.requestIdleCallback === "function") {
    const id = browser.requestIdleCallback(() => work(), { timeout: 1800 });

    return () => {
      if (typeof browser.cancelIdleCallback === "function") {
        browser.cancelIdleCallback(id);
      }
    };
  }

  const timeoutId = globalThis.setTimeout(work, 900);
  return () => {
    globalThis.clearTimeout(timeoutId);
  };
}

function normalizeUniqueHrefs(hrefs: string[]): string[] {
  return Array.from(
    new Set(
      hrefs.filter((href) => {
        return href.length > 0;
      })
    )
  );
}

export function ContinueToolsPrefetch({
  hrefs,
  rootMargin = "320px",
}: ContinueToolsPrefetchProps) {
  const router = useRouter();
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const normalizedHrefs = useMemo(() => normalizeUniqueHrefs(hrefs), [hrefs]);

  useEffect(() => {
    if (normalizedHrefs.length === 0) return;

    const element = triggerRef.current;
    if (!element) return;

    const hrefsToPrefetch = normalizedHrefs.slice(0, PREFETCH_LIMIT);
    let cancelIdleWork: (() => void) | null = null;

    const prefetchAll = () => {
      cancelIdleWork = runWhenIdle(() => {
        hrefsToPrefetch.forEach((href) => {
          if (prefetchedRoutes.has(href)) return;
          prefetchedRoutes.add(href);
          router.prefetch(href);
        });
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      prefetchAll();
      return () => {
        cancelIdleWork?.();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        prefetchAll();
        observer.disconnect();
      },
      { rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelIdleWork?.();
    };
  }, [normalizedHrefs, rootMargin, router]);

  return <div ref={triggerRef} className="h-0 w-0" aria-hidden />;
}
