"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const MAX_ROUTE_WAIT_MS = 9000;
const FINISH_ANIMATION_MS = 180;

type ProgressPhase = "idle" | "starting" | "running" | "finishing";

function isPrimaryUnmodifiedClick(event: MouseEvent): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

function shouldTrackAnchor(anchor: HTMLAnchorElement): boolean {
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#")) return false;
  if (anchor.target && anchor.target !== "_self") return false;
  if (anchor.hasAttribute("download")) return false;
  return true;
}

export function RouteTransitionProgress() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<ProgressPhase>("idle");
  const timeoutRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const lastPathnameRef = useRef<string>(pathname);

  const clearTimers = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  }, []);

  const finish = useCallback(() => {
    setPhase((current) => (current === "idle" ? current : "finishing"));

    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
    }

    finishTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
      finishTimerRef.current = null;
    }, FINISH_ANIMATION_MS);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    clearTimers();
    setPhase("starting");

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setPhase("running");
      });
    });

    timeoutRef.current = window.setTimeout(() => {
      finish();
    }, MAX_ROUTE_WAIT_MS);
  }, [clearTimers, finish]);

  useEffect(() => {
    const previousPathname = lastPathnameRef.current;
    const hasRouteChanged = previousPathname !== pathname;
    let rafId: number | null = null;

    if (hasRouteChanged && phase !== "idle") {
      rafId = window.requestAnimationFrame(() => {
        finish();
      });
    }

    lastPathnameRef.current = pathname;

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [finish, pathname, phase]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!isPrimaryUnmodifiedClick(event)) return;

      const target = event.target as Element | null;
      if (!target) return;

      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor || !shouldTrackAnchor(anchor)) return;

      const nextUrl = new URL(anchor.href, window.location.href);
      if (nextUrl.origin !== window.location.origin) return;

      const samePathAndQuery =
        nextUrl.pathname === window.location.pathname &&
        nextUrl.search === window.location.search;

      if (samePathAndQuery) return;

      start();
    };

    const onPopState = () => {
      start();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
    };
  }, [clearTimers, start]);

  const overlayClassName =
    phase === "idle"
      ? "opacity-0"
      : phase === "finishing"
        ? "opacity-0"
        : "opacity-100";

  const cardClassName =
    phase === "idle"
      ? "translate-y-1 scale-[0.98]"
      : phase === "finishing"
        ? "translate-y-1 scale-[0.98]"
        : "translate-y-0 scale-100";

  return (
    <div
      aria-live="polite"
      aria-busy={phase !== "idle"}
      className={`pointer-events-none fixed inset-0 z-[120] flex items-center justify-center transition-opacity duration-180 ${overlayClassName}`}
    >
      <div aria-hidden className="absolute inset-0 bg-[#fffdf9]/34 backdrop-blur-[1px]" />

      <div
        role="status"
        className={`relative inline-flex items-center gap-2 rounded-full border border-[#e8e1d6] bg-white/92 px-4 py-2 text-xs font-semibold text-[#6b6760] shadow-[0_8px_26px_rgba(28,26,20,0.08)] transition-transform duration-180 ${cardClassName}`}
      >
        <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-[#e8672a]" />
        Loading...
      </div>
    </div>
  );
}
