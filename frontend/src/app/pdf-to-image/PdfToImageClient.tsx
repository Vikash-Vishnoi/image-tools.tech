"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { LazyAppDropdown as AppDropdown } from "@/components/LazyAppDropdown";
import { RemoveButton } from "@/components/RemoveButton";
import { useUploadFlowScroll } from "@/hooks/useUploadFlowScroll";
import { runBackendConversion } from "@/lib/backendConversion";
import { MAX_BACKEND_FILE_BYTES } from "@/lib/conversionUi";
import type { PdfToImageOutputFormat } from "@/lib/pdfToImageRuntime";
import { formatFileSize } from "@/lib/utils";

type OutputFormat = PdfToImageOutputFormat;

export type PdfToImageClientProps = {
  title?: string;
  description?: string;
  defaultOutputFormat?: OutputFormat;
  lockOutputFormat?: boolean;
};

<<<<<<< HEAD
=======
const MAX_SIZE_BYTES = 100 * 1024 * 1024;


>>>>>>> origin/main
function formatLabel(format: OutputFormat): string {
  if (format === "jpg") return "JPG";
  if (format === "png") return "PNG";
  if (format === "webp") return "WebP";
  return "AVIF";
}

function supportsQuality(format: OutputFormat): boolean {
  return format === "jpg" || format === "webp" || format === "avif";
}

export function PdfToImageClient({
  title = "PDF to Image Converter",
  description =
<<<<<<< HEAD
    "Upload a PDF, choose output type (JPG, PNG, WebP, AVIF), and download the converted result.",
=======
    "Upload a PDF, choose output type (JPG, PNG, WebP, AVIF), and prepare pages for backend conversion.",
>>>>>>> origin/main
  defaultOutputFormat = "jpg",
  lockOutputFormat = false,
}: PdfToImageClientProps = {}) {
  const [inputFiles, setInputFiles] = useState<File[]>([]);
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();

  const [outputFormat, setOutputFormat] = useState<OutputFormat>(defaultOutputFormat);
  const [qualityPercent, setQualityPercent] = useState<number>(100);

  const runStepRef = useRef<HTMLDivElement | null>(null);
<<<<<<< HEAD
  const downloadsRef = useRef<HTMLDivElement | null>(null);

  const accept = useMemo(() => ["application/pdf", ".pdf"], []);
  const totalOutputBytes = useMemo(
    () => conversion.outputs.reduce((sum, out) => sum + out.blob.size, 0),
    [conversion.outputs]
  );

=======
  const canSubmit = inputFiles.length > 0;

  const accept = useMemo(() => ["application/pdf", ".pdf"], []);
>>>>>>> origin/main
  const shouldAutoScroll = () =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

  useEffect(() => {
    setOutputFormat(defaultOutputFormat);
  }, [defaultOutputFormat]);

  const runConversion = async () => {
    await conversion.run(({ files, signal, onProgress }) =>
      runBackendConversion({
        files,
        signal,
        onProgress,
        operation: {
          kind: "pdf-to-image",
          outputFormat,
          qualityPercent,
          scale: renderScale,
        },
      })
    );
  };

  const primaryOutput = conversion.outputs[0];
  const outputCount = primaryOutput?.outputCount ?? conversion.outputs.length;
  const isArchive = primaryOutput?.mimeType === "application/zip";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2 text-center sm:space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#d4cfc4] bg-[#ede8df] px-4 py-2 text-xs font-semibold text-[#6b6760]">
<<<<<<< HEAD
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e8672a] text-white">*</span>
          Backend-powered PDF extraction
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

        {inputFiles.length === 0 ? (
          <FileUploader
            label="Upload PDF"
            helperText={`Upload one PDF (max ${formatFileSize(MAX_BACKEND_FILE_BYTES)}).`}
            accept={accept}
            multiple={false}
            maxFiles={1}
            maxSizeBytes={MAX_BACKEND_FILE_BYTES}
            onFiles={(files) => {
<<<<<<< HEAD
              conversion.setInputFiles(files.slice(0, 1));
=======
              setInputFiles(files.slice(0, 1));
>>>>>>> origin/main
              if (shouldAutoScroll()) {
                onUpload();
              }
            }}
          />
        ) : (
          <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-bold">Selected file</div>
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
                        setInputFiles([]);
                        resetUploadFlow();
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {inputFiles.length > 0 ? (
          <div ref={optionsRef} className="mb-5 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div>
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Output image type</div>
              <div className="mt-2">
                {lockOutputFormat ? (
                  <div className="inline-flex min-w-[122px] items-center justify-center rounded-lg border border-[#d4cfc4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1c1a14]">
                    {formatLabel(outputFormat)}
                  </div>
                ) : (
                  <AppDropdown
                    value={outputFormat}
                    onChange={(value) => {
                      setOutputFormat(value);
                      if (shouldAutoScroll()) {
                        runStepRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    ariaLabel="Output image format"
                    options={(["jpg", "png", "webp", "avif"] as OutputFormat[]).map((value) => ({
                      value,
                      label: formatLabel(value),
                    }))}
                  />
                )}
              </div>
              <div className="mt-2 text-xs text-[#6b6760]">
                PNG keeps transparency. JPG is best compatibility.
              </div>
            </div>

            <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 3</div>
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Image quality</div>
                <div className="text-sm text-[#6b6760]">{qualityPercent}%</div>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                step={1}
                value={qualityPercent}
                onChange={(event) => setQualityPercent(Number(event.currentTarget.value))}
                disabled={!supportsQuality(outputFormat)}
                className="mt-3 w-full accent-[#e8672a] disabled:cursor-not-allowed disabled:opacity-50"
              />
              <div className="mt-2 text-xs text-[#6b6760]">
                {supportsQuality(outputFormat)
                  ? "Lower quality can reduce output size."
                  : "PNG uses lossless quality."}
              </div>
            </div>
          </div>
        ) : null}

        {inputFiles.length > 0 ? (
          <div ref={runStepRef} className="mt-6">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 4</div>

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
                Convert PDF to {formatLabel(outputFormat)}
              </button>
<<<<<<< HEAD

              {conversion.status === "running" ? (
                <button
                  type="button"
                  onClick={() => conversion.cancel()}
                  className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] px-7 py-3.5 text-lg font-medium transition hover:bg-[#f7f3ec]"
                >
                  Cancel
                </button>
              ) : null}

              <div className="text-sm text-[#6b6760]">
                {conversion.status === "running"
                  ? `Converting pages... ${conversion.progress}%`
                  : conversion.status === "success"
                    ? isArchive
                      ? `Done (${outputCount} pages zipped)`
                      : "Done"
                    : null}
              </div>
            </div>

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

            {primaryOutput ? (
              <div ref={downloadsRef} className="mt-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm font-bold">
                    Download{isArchive ? ` (${outputCount} pages)` : ""} - {formatFileSize(totalOutputBytes)}
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-[#2a7a5e] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                    onClick={() => downloadBlob(primaryOutput.blob, primaryOutput.filename)}
                  >
                    {isArchive ? "Download ZIP" : "Download"}
                  </button>
                </div>

                <ul className="mt-3 divide-y divide-[#ede8df] rounded-xl border border-[#d4cfc4] bg-[#fffdf9]">
                  <li className="flex flex-col items-start gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{primaryOutput.filename}</div>
                      <div className="text-xs text-[#6b6760]">
                        {isArchive
                          ? `${outputCount} pages in ZIP - ${formatFileSize(primaryOutput.blob.size)}`
                          : `${formatLabel(outputFormat)} - ${formatFileSize(primaryOutput.blob.size)}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="rounded-full border border-[#d4cfc4] px-3 py-1.5 text-xs font-semibold hover:bg-[#f7f3ec]"
                      onClick={() => downloadBlob(primaryOutput.blob, primaryOutput.filename)}
                    >
                      {isArchive ? "Download ZIP" : "Download"}
                    </button>
                  </li>
                </ul>
              </div>
            ) : null}
=======
            </div>
            <div className="mt-4 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-3 text-sm text-[#6b6760]">
              PDF rendering will run on the backend once it is connected. Output settings remain ready.
            </div>
>>>>>>> origin/main
          </div>
        ) : null}
      </section>
    </div>
  );
}
