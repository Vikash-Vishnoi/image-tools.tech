"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";

type ContinueToolsPrefetchProps = {
  hrefs: string[];
  rootMargin?: string;
};

const prefetchedRoutes = new Set<string>();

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

    const prefetchAll = () => {
      normalizedHrefs.forEach((href) => {
        if (prefetchedRoutes.has(href)) return;
        prefetchedRoutes.add(href);
        router.prefetch(href);
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      prefetchAll();
      return;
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
    };
  }, [normalizedHrefs, rootMargin, router]);

  return <div ref={triggerRef} className="h-0 w-0" aria-hidden />;
}
