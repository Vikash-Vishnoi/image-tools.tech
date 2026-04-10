"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import type { FormatConvertClientProps } from "@/components/FormatConvertClient";

type IdleCallback = (deadline: {
  didTimeout: boolean;
  timeRemaining: () => number;
}) => void;

type IdleWindow = Window & {
  requestIdleCallback?: (callback: IdleCallback, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

const IDLE_LOAD_TIMEOUT_MS = 2200;

const LazyFormatConvertClient = dynamic(
  () => import("@/components/FormatConvertClient").then((mod) => mod.FormatConvertClient),
  { ssr: false }
);

function ConverterLoadingShell(args: {
  title: string;
  description: string;
  onLoadNow: () => void;
}) {
  const { title, description, onLoadNow } = args;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2 text-center sm:space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#d4cfc4] bg-[#ede8df] px-4 py-2 text-xs font-semibold text-[#6b6760]">
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e8672a] px-1 text-[10px] font-bold leading-none text-white">i</span>
          Preparing fast converter controls
        </div>
        <h1 className="text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto hidden max-w-3xl text-pretty text-base leading-7 text-[#6b6760] sm:block">
          {description}
        </p>
      </header>

      <section className="mt-8 min-h-[320px] rounded-2xl border border-[#d4cfc4] bg-white p-5 shadow-[0_4px_24px_rgba(28,26,20,0.06)] sm:p-6">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Loading</div>
        <div className="space-y-3 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
          <div className="h-4 w-48 rounded-full bg-[#ede8df]" aria-hidden />
          <div className="h-10 w-full rounded-xl bg-[#f7f3ec]" aria-hidden />
          <div className="h-10 w-full rounded-xl bg-[#f7f3ec]" aria-hidden />
          <p className="text-sm text-[#6b6760]">
            Conversion controls are deferred briefly to keep the page responsive during initial load.
          </p>
          <button
            type="button"
            onClick={onLoadNow}
            className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff8c5a]"
          >
            Open converter now
          </button>
        </div>
      </section>
    </div>
  );
}

export function DeferredFormatConvertClient(props: FormatConvertClientProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  const activate = useCallback(() => {
    setShouldLoad(true);
  }, []);

  useEffect(() => {
    if (shouldLoad) return;

    const win = window as IdleWindow;

    const timeoutId = window.setTimeout(() => {
      activate();
    }, IDLE_LOAD_TIMEOUT_MS);

    const idleId = win.requestIdleCallback?.(
      () => {
        activate();
      },
      { timeout: IDLE_LOAD_TIMEOUT_MS }
    );

    const onInteract = () => {
      activate();
    };

    window.addEventListener("pointerdown", onInteract, { passive: true, once: true });
    window.addEventListener("keydown", onInteract, { passive: true, once: true });
    window.addEventListener("touchstart", onInteract, { passive: true, once: true });

    return () => {
      window.clearTimeout(timeoutId);
      if (typeof idleId === "number") {
        win.cancelIdleCallback?.(idleId);
      }
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("touchstart", onInteract);
    };
  }, [activate, shouldLoad]);

  if (!shouldLoad) {
    return (
      <ConverterLoadingShell
        title={props.title}
        description={props.description}
        onLoadNow={activate}
      />
    );
  }

  return <LazyFormatConvertClient {...props} />;
}
