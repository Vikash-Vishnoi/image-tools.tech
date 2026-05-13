"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { LazyAppDropdown as AppDropdown } from "@/components/LazyAppDropdown";
import { useUploadFlowScroll } from "@/hooks/useUploadFlowScroll";
import { runBackendConversion } from "@/lib/backendConversion";
import { DEFAULT_IMAGE_ACCEPT, MAX_BACKEND_FILE_BYTES } from "@/lib/conversionUi";
import type { ImageToPdfPageSize } from "@/lib/imageToPdfRuntime";
import { formatFileSize } from "@/lib/utils";

type PageSize = ImageToPdfPageSize;

export type ImageToPdfClientProps = {
  title?: string;
  description?: string;
  inputLabel?: string;
  accept?: string[];
  uploadHelperText?: string;
};

<<<<<<< HEAD
=======
const MAX_SIZE_BYTES = 100 * 1024 * 1024;


>>>>>>> origin/main
const RemoveButton = dynamic(
  () => import("@/components/RemoveButton").then((mod) => mod.RemoveButton),
  { ssr: false }
);

function swapItems<T>(items: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) {
    return items;
  }

  const next = [...items];
  const temp = next[from];
  next[from] = next[to];
  next[to] = temp;
  return next;
}

function pageSizeLabel(size: PageSize): string {
  if (size === "image-fit") return "Same as image (fit)";
  if (size === "a3") return "A3 (297 x 420 mm)";
  if (size === "a5") return "A5 (148 x 210 mm)";
  if (size === "letter") return "Letter (8.5 x 11 in)";
  if (size === "legal") return "Legal (8.5 x 14 in)";
  return "A4 (210 x 297 mm)";
}

export function ImageToPdfClient({
  title = "Image to PDF Converter",
<<<<<<< HEAD
  description = "Combine multiple images into one PDF with the backend conversion service.",
=======
  description = "Combine multiple images into one PDF once the backend is connected.",
>>>>>>> origin/main
  inputLabel = "Upload images",
  accept: acceptProp,
  uploadHelperText,
}: ImageToPdfClientProps) {
<<<<<<< HEAD
  const conversion = useConversion();
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
=======
  const [inputFiles, setInputFiles] = useState<File[]>([]);
  const previewUrlByFileRef = useRef<Map<File, string>>(new Map());
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const canSubmit = inputFiles.length > 0;
>>>>>>> origin/main

  const [pageSize, setPageSize] = useState<PageSize>("a4");
  const [marginMm, setMarginMm] = useState<number>(10);
  const [jpegQualityPercent, setJpegQualityPercent] = useState<number>(100);

  const accept = useMemo(
    () =>
      acceptProp ?? [...DEFAULT_IMAGE_ACCEPT],
    [acceptProp]
  );

  const helperText =
    uploadHelperText ??
    `You can select multiple images (JPG, PNG, WebP, AVIF, HEIC). Max file size ${formatFileSize(MAX_BACKEND_FILE_BYTES)} each (up to 30 images).`;

  const totalInputBytes = useMemo(
    () => inputFiles.reduce((sum, file) => sum + file.size, 0),
    [inputFiles]
  );

<<<<<<< HEAD
=======
  const previews = useMemo(
    () => {
      const active = new Set(inputFiles);
      const previewMap = previewUrlByFileRef.current;

      for (const file of inputFiles) {
        if (!previewMap.has(file)) {
          previewMap.set(file, URL.createObjectURL(file));
        }
      }

      for (const [file, url] of previewMap) {
        if (active.has(file)) continue;
        URL.revokeObjectURL(url);
        previewMap.delete(file);
      }

      return inputFiles.map((file) => ({
        file,
        url: previewMap.get(file) ?? "",
      }));
    },
    [inputFiles]
  );

>>>>>>> origin/main
  useEffect(() => {
    const nextUrls = conversion.inputFiles.map((file) => URL.createObjectURL(file));
    const rafId = window.requestAnimationFrame(() => {
      setPreviewUrls(nextUrls);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      for (const url of nextUrls) {
        URL.revokeObjectURL(url);
      }
    };
  }, [conversion.inputFiles]);

  const previews = useMemo(
    () =>
      conversion.inputFiles.map((file, index) => ({
        file,
        url: previewUrls[index] ?? "",
      })),
    [conversion.inputFiles, previewUrls]
  );

  useEffect(() => {
    if (previewIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewIndex(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewIndex]);

<<<<<<< HEAD
  const runConversion = async () => {
    await conversion.run(({ files, signal, onProgress }) =>
      runBackendConversion({
        files,
        signal,
        onProgress,
        operation: {
          kind: "image-to-pdf",
          pageSize,
          marginMm,
          jpegQualityPercent,
        },
      })
    );
  };
=======
>>>>>>> origin/main

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2 text-center sm:space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#d4cfc4] bg-[#ede8df] px-4 py-2 text-xs font-semibold text-[#6b6760]">
<<<<<<< HEAD
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e8672a] text-white">*</span>
          Backend-powered PDF builder
=======
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e8672a] text-white">✦</span>
          Backend conversion in progress · UI ready
>>>>>>> origin/main
        </div>
        <h1 className="text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto hidden max-w-3xl text-pretty text-base leading-7 text-[#6b6760] sm:block">
          {description}
        </p>
      </header>

      <section className="mt-8 rounded-2xl border border-[#d4cfc4] bg-white p-5 shadow-[0_4px_24px_rgba(28,26,20,0.06)] sm:p-6">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 1</div>

        <FileUploader
          label={inputLabel}
          helperText={helperText}
          hideHelperTextOnMobile
          accept={accept}
          multiple
          maxFiles={30}
          maxSizeBytes={MAX_BACKEND_FILE_BYTES}
          onFiles={(files) => {
<<<<<<< HEAD
            const merged = [...conversion.inputFiles, ...files];
            conversion.setInputFiles(merged.slice(0, 30));
=======
            const merged = [...inputFiles, ...files];
            const nextFiles = merged.slice(0, 30);
            setInputFiles(nextFiles);
>>>>>>> origin/main
            onUpload();
          }}
        />

        {inputFiles.length > 0 ? (
          <div ref={optionsRef} className="mb-5 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div>
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Page size</div>
              <div className="mt-2">
                <AppDropdown
                  value={pageSize}
                  onChange={(value) => setPageSize(value)}
                  ariaLabel="Page size"
                  options={(["a4", "letter", "legal", "a3", "a5", "image-fit"] as PageSize[]).map((size) => ({
                    value: size,
                    label: pageSizeLabel(size),
                  }))}
                />
              </div>
              <div className="mt-2 text-xs text-[#6b6760]">
                {pageSize === "image-fit"
                  ? "Each PDF page uses the original image dimensions."
                  : "Standard paper-size output."}
              </div>
            </div>

            <label className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 3</div>
              <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">
                <span>Page margin</span>
                <span>{pageSize === "image-fit" ? "Not used" : `${Math.max(0, Math.min(30, marginMm))} mm`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                step={1}
                value={marginMm}
                onChange={(event) => setMarginMm(Number(event.currentTarget.value))}
                disabled={pageSize === "image-fit"}
                className="mt-3 w-full accent-[#e8672a] disabled:cursor-not-allowed disabled:opacity-50"
              />
              <div className="mt-2 text-xs text-[#6b6760]">
                {pageSize === "image-fit" ? "Margins are ignored in Same as image mode." : "Applied to all pages."}
              </div>
            </label>

            <label className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 4</div>
              <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">
                <span>JPEG quality</span>
                <span>{Math.max(60, Math.min(100, jpegQualityPercent))}%</span>
              </div>
              <input
                type="range"
                min={60}
                max={100}
                step={1}
                value={jpegQualityPercent}
                onChange={(event) => setJpegQualityPercent(Number(event.currentTarget.value))}
                className="mt-3 w-full accent-[#e8672a]"
              />
            </label>
          </div>
        ) : null}

        {inputFiles.length > 0 ? (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold">
                Selected files: {inputFiles.length} ({formatFileSize(totalInputBytes)})
              </div>
              <button
                type="button"
                className="text-sm text-[#6b6760] underline underline-offset-4 hover:text-[#1c1a14]"
                onClick={() => {
                  setPreviewIndex(null);
                  setInputFiles([]);
                  resetUploadFlow();
                }}
              >
                Clear
              </button>
            </div>

            <ul className="mt-3 divide-y divide-[#ede8df] rounded-xl border border-[#d4cfc4] bg-[#fffdf9]">
              {previews.map(({ file, url }, index) => (
                <li key={`${file.name}-${file.size}-${index}`} className="px-4 py-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPreviewIndex(index)}
                        className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#d4cfc4] bg-[linear-gradient(45deg,#f3eee4_25%,#fff_25%,#fff_50%,#f3eee4_50%,#f3eee4_75%,#fff_75%,#fff_100%)] bg-[length:16px_16px]"
                        aria-label={`Preview ${file.name}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={file.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain p-1 transition group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute bottom-1 right-1 rounded bg-[#1c1a14]/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          View
                        </span>
                      </button>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{file.name}</div>
                        <div className="text-xs text-[#6b6760]">
                          {formatFileSize(file.size)} - Page {index + 1}
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full flex-wrap items-center justify-start gap-2 sm:w-auto sm:justify-end">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => {
                          setInputFiles(swapItems(inputFiles, index, index - 1));
                        }}
                        className="rounded-lg border border-[#d4cfc4] px-2 py-1 text-xs disabled:opacity-40"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={index === inputFiles.length - 1}
                        onClick={() => {
                          setInputFiles(swapItems(inputFiles, index, index + 1));
                        }}
                        className="rounded-lg border border-[#d4cfc4] px-2 py-1 text-xs disabled:opacity-40"
                      >
                        Down
                      </button>
<<<<<<< HEAD
                      <RemoveButton
                        compact
                        onClick={() => {
                          const next = conversion.inputFiles.filter((_, i) => i !== index);
                          conversion.setInputFiles(next);
                        }}
                      />
=======
                                <RemoveButton
                                  compact
                                  onClick={() => {
                                    const next = inputFiles.filter((_, i) => i !== index);
                                    setInputFiles(next);
                                  }}
                                />
>>>>>>> origin/main
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
<<<<<<< HEAD
                disabled={!conversion.canRun}
                onClick={runConversion}
=======
                disabled={!canSubmit}
>>>>>>> origin/main
                className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-9 py-3.5 text-lg font-semibold text-white transition hover:bg-[#ff8c5a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Convert to PDF
              </button>
            </div>
<<<<<<< HEAD

            {conversion.status === "running" ? (
              <div className="mt-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#ede8df]">
                  <div
                    className="h-full bg-[#e8672a] transition-[width]"
                    style={{ width: `${conversion.progress}%` }}
                  />
                </div>
              </div>
            ) : null}

            {conversion.error ? (
              <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                {conversion.error}
              </div>
            ) : null}

            {conversion.outputs[0] ? (
              <div className="mt-6">
                <div className="text-sm font-bold">Downloads</div>
                <ul className="mt-3 divide-y divide-[#ede8df] rounded-xl border border-[#d4cfc4] bg-[#fffdf9]">
                  <li className="flex flex-col items-start gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{conversion.outputs[0].filename}</div>
                      <div className="text-xs text-[#6b6760]">
                        PDF - {formatFileSize(conversion.outputs[0].blob.size)}
                      </div>
                    </div>
                    <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d4cfc4] bg-white px-3 py-1.5 text-xs font-medium transition hover:bg-[#f7f3ec]"
                        onClick={async () => {
                          const out = conversion.outputs[0];
                          if (!out) return;
                          const fileToShare =
                            out.blob instanceof File
                              ? out.blob
                              : new File([out.blob], out.filename, { type: out.mimeType });
                          await shareFileToWhatsApp(fileToShare);
                        }}
                      >
                        <span aria-hidden="true" className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#25D366] px-1 text-[10px] font-bold leading-none text-white">W</span>
                        Share
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-[#2a7a5e] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                        onClick={() =>
                          downloadBlob(conversion.outputs[0].blob, conversion.outputs[0].filename)
                        }
                      >
                        Download
                      </button>
                    </div>
                  </li>
                </ul>
              </div>
            ) : null}
=======
            <div className="mt-4 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-3 text-sm text-[#6b6760]">
              PDF creation will run on the backend once it is connected. Page order and settings are ready.
            </div>
>>>>>>> origin/main
          </div>
        ) : null}
      </section>

      {previewIndex !== null && previews[previewIndex] ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1a14]/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewIndex(null)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl border border-[#d4cfc4] bg-white p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{previews[previewIndex].file.name}</div>
                <div className="text-xs text-[#6b6760]">
                  {formatFileSize(previews[previewIndex].file.size)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                className="rounded-lg border border-[#d4cfc4] px-3 py-1.5 text-xs font-semibold"
              >
                Close
              </button>
            </div>

            <div className="flex max-h-[75vh] items-center justify-center overflow-auto rounded-xl border border-[#d4cfc4] bg-[linear-gradient(45deg,#f3eee4_25%,#fff_25%,#fff_50%,#f3eee4_50%,#f3eee4_75%,#fff_75%,#fff_100%)] bg-[length:20px_20px] p-2">
              <div className="relative h-[70vh] w-full max-w-[90vw]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previews[previewIndex].url}
                  alt={previews[previewIndex].file.name}
                  loading="lazy"
                  decoding="async"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
