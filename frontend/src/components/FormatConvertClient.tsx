"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { LazyAppDropdown as AppDropdown } from "@/components/LazyAppDropdown";
import { useUploadFlowScroll } from "@/hooks/useUploadFlowScroll";
import { runBackendConversion } from "@/lib/backendConversion";
import type { RasterFormat } from "@/lib/formatConvert";
import { clamp } from "@/lib/imageEngineUtils";
import { MAX_BACKEND_FILE_BYTES } from "@/lib/conversionUi";
import { downloadBlob, formatFileSize, shareFileToWhatsApp } from "@/lib/utils";

const RemoveButton = dynamic(
  () => import("@/components/RemoveButton").then((mod) => mod.RemoveButton),
  { ssr: false }
);

function formatLabel(format: RasterFormat): string {
  switch (format) {
    case "jpg":
      return "JPG";
    case "png":
      return "PNG";
    case "webp":
      return "WebP";
    case "avif":
      return "AVIF";
    default:
      return format;
  }
}

export type FormatConvertClientProps = {
  from: RasterFormat | "heic";
  to: RasterFormat;
  title: string;
  description: string;
  inputLabel?: string;
  allowOutputSourceFormat?: boolean;
};

export function FormatConvertClient({
  from,
  to,
  title,
  description,
  inputLabel,
  allowOutputSourceFormat = false,
}: FormatConvertClientProps) {
  const addMoreInputRef = useRef<HTMLInputElement | null>(null);
<<<<<<< HEAD
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();
=======
  const [inputFiles, setInputFiles] = useState<File[]>([]);
>>>>>>> origin/main

  const outputOptions = useMemo<RasterFormat[]>(
    () =>
      (["jpg", "png", "webp", "avif"] as RasterFormat[]).filter(
        (format) => allowOutputSourceFormat || format !== from
      ),
    [allowOutputSourceFormat, from]
  );
  const [outputFormat, setOutputFormat] = useState<RasterFormat>(to);
  const [qualityPercent, setQualityPercent] = useState<number>(100);
  const [fillWhiteForJpg, setFillWhiteForJpg] = useState<boolean>(true);
<<<<<<< HEAD
=======
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();
>>>>>>> origin/main

  const accept = useMemo(() => {
    const baseTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
      ".jpg",
      ".jpeg",
      ".png",
      ".webp",
      ".avif",
    ];

    if (from === "heic" || allowOutputSourceFormat) {
      return [...baseTypes, "image/heic", "image/heif", ".heic", ".heif"];
    }

    return baseTypes;
  }, [allowOutputSourceFormat, from]);
  const acceptAttr = useMemo(() => accept.join(","), [accept]);
  const qualitySafe = useMemo(() => clamp(qualityPercent, 50, 100), [qualityPercent]);
  const beforeBytes = useMemo(
    () => conversion.inputFiles.reduce((sum, file) => sum + file.size, 0),
    [conversion.inputFiles]
  );
  const afterBytes = useMemo(
    () => conversion.outputs.reduce((sum, out) => sum + out.blob.size, 0),
    [conversion.outputs]
  );

  const canSubmit = inputFiles.length > 0;

  useEffect(() => {
    setOutputFormat(to);
  }, [to]);

  useEffect(() => {
    if (outputOptions.includes(outputFormat)) return;
    setOutputFormat(outputOptions[0] ?? to);
  }, [outputFormat, outputOptions, to]);

  const runConversion = async () => {
    await conversion.run(({ files, signal, onProgress }) =>
      runBackendConversion({
        files,
        signal,
        onProgress,
        operation: {
          kind: "format",
          outputFormat,
          qualityPercent: qualitySafe,
          background: outputFormat === "jpg" && fillWhiteForJpg ? "#ffffff" : undefined,
        },
      })
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2 text-center sm:space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#d4cfc4] bg-[#ede8df] px-4 py-2 text-xs font-semibold text-[#6b6760]">
<<<<<<< HEAD
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e8672a] text-white">*</span>
          Backend-powered conversion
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

      <section
        className={
          "mt-8 rounded-2xl border border-[#d4cfc4] bg-white p-5 shadow-[0_4px_24px_rgba(28,26,20,0.06)] sm:p-6 " +
          (inputFiles.length > 0 ? "pb-24 sm:pb-6" : "")
        }
      >
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 1</div>

        {inputFiles.length === 0 ? (
          <FileUploader
            label={inputLabel ?? "Upload images"}
            helperText={`Max file size ${formatFileSize(MAX_BACKEND_FILE_BYTES)} each. Paste from clipboard also works.`}
            accept={accept}
            multiple
            maxFiles={20}
            maxSizeBytes={MAX_BACKEND_FILE_BYTES}
            onFiles={(files) => {
              setInputFiles(files);
              onUpload();
            }}
          />
        ) : (
          <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold">Selected files</div>
              <button
                type="button"
                className="text-sm text-[#6b6760] underline underline-offset-4 hover:text-[#1c1a14]"
                onClick={() => {
                  setInputFiles([]);
                  resetUploadFlow();
                }}
              >
                Clear
              </button>
            </div>

            <div className="mt-2 text-xs text-[#6b6760]">
              {inputFiles.length} file{inputFiles.length > 1 ? "s" : ""}
            </div>

            <ul className="mt-3 divide-y divide-[#ede8df] rounded-xl border border-[#d4cfc4] bg-white">
              {inputFiles.map((file, index) => (
                <li key={`${file.name}-${file.size}-${index}`} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{file.name}</div>
                      <div className="text-xs text-[#6b6760]">{formatFileSize(file.size)}</div>
                    </div>
                    <RemoveButton
                      compact
                      onClick={() => {
                        const nextFiles = inputFiles.filter((_, fileIndex) => fileIndex !== index);
                        setInputFiles(nextFiles);
                        if (nextFiles.length === 0) {
                          resetUploadFlow();
                        }
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-3">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] px-4 py-2 text-xs font-semibold text-[#1c1a14] transition hover:bg-[#f7f3ec]"
                onClick={() => addMoreInputRef.current?.click()}
              >
                Add more
              </button>
              <input
                ref={addMoreInputRef}
                type="file"
                className="hidden"
                accept={acceptAttr}
                multiple
                onChange={(event) => {
                  const pickedFiles = Array.from(event.currentTarget.files ?? []);
                  event.currentTarget.value = "";
                  if (pickedFiles.length === 0) return;

                  const allowed = pickedFiles.filter((file) => file.size <= MAX_BACKEND_FILE_BYTES);
                  if (allowed.length === 0) return;

                  const merged = [...inputFiles, ...allowed];
                  setInputFiles(merged.slice(0, 20));
                  onUpload();
                }}
              />
            </div>
          </div>
        )}

<<<<<<< HEAD
        {conversion.inputFiles.length > 0 ? (
          <div ref={optionsRef} className="mb-5 mt-6">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div>
            <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Output format</div>
                <AppDropdown
                  value={outputFormat}
                  onChange={(value) => setOutputFormat(value)}
                  ariaLabel="Output format"
                  menuAlign="right"
                  buttonClassName="inline-flex min-w-[122px] items-center justify-between gap-2 rounded-lg border border-[#d4cfc4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1c1a14] shadow-[0_1px_0_rgba(0,0,0,0.02)] transition hover:border-[#e8672a]/55 focus:outline-none focus:ring-2 focus:ring-[#e8672a]/25"
                  options={outputOptions.map((format) => ({
                    value: format,
                    label: formatLabel(format),
                  }))}
=======
        {inputFiles.length > 0 ? (
        <div ref={optionsRef} className="mb-5 mt-6">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div>
          <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Output format</div>
              <AppDropdown
                value={outputFormat}
                onChange={(value) => setOutputFormat(value)}
                ariaLabel="Output format"
                menuAlign="right"
                buttonClassName="inline-flex min-w-[122px] items-center justify-between gap-2 rounded-lg border border-[#d4cfc4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1c1a14] shadow-[0_1px_0_rgba(0,0,0,0.02)] transition hover:border-[#e8672a]/55 focus:outline-none focus:ring-2 focus:ring-[#e8672a]/25"
                options={outputOptions.map((fmt) => ({
                  value: fmt,
                  label: formatLabel(fmt),
                }))}
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Quality</div>
              <div className="text-sm font-medium text-[#1c1a14]">
                {qualitySafe}%
              </div>
            </div>

            <input
              type="range"
              min={50}
              max={100}
              step={1}
              value={qualitySafe}
              onChange={(e) => setQualityPercent(Number(e.currentTarget.value))}
              className="mt-3 w-full accent-[#e8672a]"
            />

            <div className="mt-2 text-xs text-[#6b6760]">
              Default 100% keeps quality. Lower only if you want smaller files.
            </div>

            {outputFormat === "jpg" && from !== "jpg" ? (
              <label className="mt-3 flex items-start gap-2 text-xs text-[#6b6760]">
                <input
                  type="checkbox"
                  checked={fillWhiteForJpg}
                  onChange={(e) => setFillWhiteForJpg(e.currentTarget.checked)}
                  className="mt-0.5 accent-[#e8672a]"
>>>>>>> origin/main
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Quality</div>
                <div className="text-sm font-medium text-[#1c1a14]">{qualitySafe}%</div>
              </div>

              <input
                type="range"
                min={50}
                max={100}
                step={1}
                value={qualitySafe}
                onChange={(event) => setQualityPercent(Number(event.currentTarget.value))}
                className="mt-3 w-full accent-[#e8672a]"
              />

              <div className="mt-2 text-xs text-[#6b6760]">
                Default 100% keeps quality. Lower only if you want smaller files.
              </div>

              {outputFormat === "jpg" && from !== "jpg" ? (
                <label className="mt-3 flex items-start gap-2 text-xs text-[#6b6760]">
                  <input
                    type="checkbox"
                    checked={fillWhiteForJpg}
                    onChange={(event) => setFillWhiteForJpg(event.currentTarget.checked)}
                    className="mt-0.5 accent-[#e8672a]"
                  />
                  <span>Fill transparent background with white (recommended for JPG)</span>
                </label>
              ) : null}
            </div>
          </div>
        ) : null}

        {inputFiles.length > 0 ? (
          <div className="mt-6">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 3</div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
<<<<<<< HEAD
                disabled={!conversion.canRun}
                onClick={runConversion}
                className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-9 py-3.5 text-lg font-semibold text-white transition hover:bg-[#ff8c5a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Convert
=======
                disabled={!canSubmit}
                className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-9 py-3.5 text-lg font-semibold text-white transition hover:bg-[#ff8c5a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Convert to {formatLabel(outputFormat)}
>>>>>>> origin/main
              </button>

              {conversion.status === "running" ? (
                <button
                  type="button"
                  onClick={() => conversion.cancel()}
                  className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] px-7 py-3.5 text-lg font-medium transition hover:bg-[#f7f3ec]"
                >
                  Cancel
                </button>
              ) : null}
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
                <div className="mt-2 text-center text-sm text-[#6b6760]">
                  Converting... {conversion.progress}%
                </div>
              </div>
            ) : null}

            {conversion.error ? (
              <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                {conversion.error}
              </div>
            ) : null}

            {conversion.status === "success" && conversion.outputs.length > 0 ? (
              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-[#b8ddc9] bg-[#e8f5ee] p-4">
                  <div className="text-sm font-semibold text-[var(--forest-ink)]">Result</div>
                  <div className="mt-2 text-sm text-[var(--forest-ink)]">
                    {formatFileSize(beforeBytes)} to {formatFileSize(afterBytes)}
                  </div>
                </div>

                <ul className="divide-y divide-[#d4cfc4] overflow-hidden rounded-xl border border-[#d4cfc4] bg-white">
                  {conversion.outputs.map((out, index) => (
                    <li
                      key={`${out.filename}-${out.blob.size}-${index}`}
                      className="flex flex-col items-start gap-3 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{out.filename}</div>
                        <div className="text-xs text-[#6b6760]">{formatFileSize(out.blob.size)}</div>
                      </div>
                      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4cfc4] bg-white px-3 py-1.5 text-xs font-medium transition hover:bg-[#f7f3ec]"
                          onClick={async () => {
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
                          onClick={() => downloadBlob(out.blob, out.filename)}
                        >
                          Download
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
=======
            <div className="mt-4 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-3 text-sm text-[#6b6760]">
              Conversion runs on the backend once it is connected. This page keeps the same layout and settings for now.
            </div>
>>>>>>> origin/main
          </div>
        ) : null}
      </section>

      {inputFiles.length > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#d4cfc4] bg-[rgba(255,253,249,0.96)] p-3 backdrop-blur sm:hidden">
          <div className="mx-auto flex w-full max-w-6xl items-center gap-3">
            <div className="min-w-0 flex-1 text-xs font-semibold text-[#6b6760]">
              {inputFiles.length} file{inputFiles.length > 1 ? "s" : ""} ready
            </div>

            <button
              type="button"
<<<<<<< HEAD
              disabled={!conversion.canRun}
              onClick={runConversion}
              className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
=======
              disabled={!canSubmit}
              className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#ff8c5a] disabled:cursor-not-allowed disabled:opacity-60"
>>>>>>> origin/main
            >
              Convert
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
