"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { LazyAppDropdown as AppDropdown } from "@/components/LazyAppDropdown";
import { RemoveButton } from "@/components/RemoveButton";
import { useConversion } from "@/hooks/useConversion";
import { useUploadFlowScroll } from "@/hooks/useUploadFlowScroll";
import { runBackendConversion } from "@/lib/backendConversion";
import { downloadBlob, formatFileSize } from "@/lib/utils";

const MAX_SIZE_BYTES = 100 * 1024 * 1024;
const MAX_WIDTH_DEFAULT = 1920;

type PresetKey =
  | "passport-standard"
  | "aadhar"
  | "whatsapp-dp"
  | "instagram"
  | "instagram-story"
  | "youtube-thumbnail"
  | "facebook-post"
  | "facebook-cover"
  | "signature"
  | "photo-2x2"
  | "product-square"
  | "custom";

type Preset = {
  key: PresetKey;
  title: string;
  width: number;
  height: number;
  helper: string;
};

export type CompressImageClientProps = {
  title?: string;
  description?: string;
  inputLabel?: string;
  accept?: string[];
  uploadHelperText?: string;
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function mmToPx(mm: number, dpi: number): number {
  return Math.round((mm * dpi) / 25.4);
}

async function getImageDimensions(file: File): Promise<{ width: number; height: number } | null> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      const dims = { width: bitmap.width, height: bitmap.height };
      bitmap.close();
      if (dims.width > 0 && dims.height > 0) return dims;
    } catch {
      // Fall back to HTML image decoding.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Failed to decode image"));
    });

    const width = img.naturalWidth || 0;
    const height = img.naturalHeight || 0;
    return width > 0 && height > 0 ? { width, height } : null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function getDisplayHeading(title: string): string {
  const normalized = title.trim();
  return normalized.length >= 20 ? normalized : `${normalized} Online Tool`;
}

export function CompressImageClient({
  title = "Compress Image",
  description = "Reduce image file size through the backend conversion service.",
  inputLabel = "Upload an image",
  accept: acceptProp,
  uploadHelperText,
}: CompressImageClientProps = {}) {
  const conversion = useConversion();
  const hasInputFile = conversion.inputFiles.length > 0;
  const headingTitle = useMemo(() => getDisplayHeading(title), [title]);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();

  const [qualityPercent, setQualityPercent] = useState<number>(80);
  const [targetSizeKbInput, setTargetSizeKbInput] = useState<string>("");
  const [presetKey, setPresetKey] = useState<PresetKey>("custom");
  const [customWidth, setCustomWidth] = useState<number>(MAX_WIDTH_DEFAULT);
  const [customHeight, setCustomHeight] = useState<number>(MAX_WIDTH_DEFAULT);
  const [customWidthInput, setCustomWidthInput] = useState<string>(String(MAX_WIDTH_DEFAULT));
  const [customHeightInput, setCustomHeightInput] = useState<string>(String(MAX_WIDTH_DEFAULT));
  const [lockAspect, setLockAspect] = useState<boolean>(false);
  const [aspectRatio, setAspectRatio] = useState<number>(1);

  const accept = useMemo(
    () =>
      acceptProp ?? [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/avif",
        "image/heic",
        "image/heif",
        ".jpg",
        ".jpeg",
        ".png",
        ".webp",
        ".avif",
        ".heic",
        ".heif",
      ],
    [acceptProp]
  );
  const acceptAttr = useMemo(() => accept.join(","), [accept]);
  const helperText =
    uploadHelperText ??
    `Max file size ${formatFileSize(MAX_SIZE_BYTES)}. Paste from clipboard also works.`;

  const presets = useMemo<Preset[]>(() => {
    const dpi = 300;
    return [
      { key: "passport-standard", title: "Passport photo", width: 413, height: 531, helper: "35 x 45mm (413 x 531px @ 300dpi)" },
      { key: "aadhar", title: "Aadhar card photo", width: mmToPx(35, dpi), height: mmToPx(35, dpi), helper: "35 x 35mm (413 x 413px @ 300dpi)" },
      { key: "whatsapp-dp", title: "WhatsApp DP", width: 500, height: 500, helper: "500 x 500px" },
      { key: "instagram", title: "Instagram post", width: 1080, height: 1080, helper: "1080 x 1080px" },
      { key: "instagram-story", title: "Instagram story / reel", width: 1080, height: 1920, helper: "1080 x 1920px" },
      { key: "youtube-thumbnail", title: "YouTube thumbnail", width: 1280, height: 720, helper: "1280 x 720px" },
      { key: "facebook-post", title: "Facebook post", width: 1200, height: 630, helper: "1200 x 630px" },
      { key: "facebook-cover", title: "Facebook cover", width: 820, height: 312, helper: "820 x 312px" },
      { key: "signature", title: "Signature upload", width: 400, height: 150, helper: "400 x 150px" },
      { key: "photo-2x2", title: "2 x 2 inch photo", width: 600, height: 600, helper: "600 x 600px @ 300dpi" },
      { key: "product-square", title: "Product image square", width: 1000, height: 1000, helper: "1000 x 1000px" },
      { key: "custom", title: "Custom", width: 1000, height: 1000, helper: "Set your own size" },
    ];
  }, []);

  const selectedPreset = useMemo(
    () => presets.find((preset) => preset.key === presetKey) ?? presets[presets.length - 1],
    [presetKey, presets]
  );

  const parsedTargetSizeKb = useMemo(() => {
    const raw = targetSizeKbInput.trim();
    if (!raw) return null;

    const value = Number(raw);
    if (!Number.isFinite(value)) return null;

    return clamp(Math.round(value), 20, 102400);
  }, [targetSizeKbInput]);

  const usesExactTargetSize = parsedTargetSizeKb !== null;
  const targetDimensions = useMemo(() => {
    if (presetKey !== "custom") {
      return { width: selectedPreset.width, height: selectedPreset.height };
    }

    return {
      width: Math.max(1, Math.round(customWidth)),
      height: Math.max(1, Math.round(customHeight)),
    };
  }, [customHeight, customWidth, presetKey, selectedPreset.height, selectedPreset.width]);
  const beforeBytes = useMemo(
    () => conversion.inputFiles.reduce((sum, file) => sum + file.size, 0),
    [conversion.inputFiles]
  );
  const afterBytes = useMemo(
    () => conversion.outputs.reduce((sum, out) => sum + out.blob.size, 0),
    [conversion.outputs]
  );

  useEffect(() => {
    const file = conversion.inputFiles[0];
    if (!file) return;

    let cancelled = false;
    void (async () => {
      try {
        const dims = await getImageDimensions(file);
        if (!dims || cancelled || presetKey !== "custom") return;

        setCustomWidth(dims.width);
        setCustomHeight(dims.height);
        setCustomWidthInput(String(dims.width));
        setCustomHeightInput(String(dims.height));
        setAspectRatio(dims.width / Math.max(1, dims.height));
      } catch {
        // Keep default dimensions when probing fails.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [conversion.inputFiles, presetKey]);

  const runCompression = async () => {
    await conversion.run(({ files, signal, onProgress }) =>
      runBackendConversion({
        files,
        signal,
        onProgress,
        operation: {
          kind: "compress",
          qualityPercent,
          targetKb: parsedTargetSizeKb ?? undefined,
          outputFormat: usesExactTargetSize ? undefined : "source",
          width: targetDimensions.width,
          height: targetDimensions.height,
        },
      })
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2 text-center sm:space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#d4cfc4] bg-[#ede8df] px-4 py-2 text-xs font-semibold text-[#6b6760]">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e8672a] text-white">*</span>
          Backend-powered compression
        </div>
        <h1 className="text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
          {headingTitle}
        </h1>
        <p className="mx-auto hidden max-w-3xl text-pretty text-base leading-7 text-[#6b6760] sm:block">
          {description}
        </p>
      </header>

      <section className="mt-8 rounded-2xl border border-[#d4cfc4] bg-white p-5 shadow-[0_4px_24px_rgba(28,26,20,0.06)] sm:p-6">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 1</div>

        <div className="mx-auto max-w-5xl">
          {!hasInputFile ? (
            <FileUploader
              label={inputLabel}
              helperText={helperText}
              accept={accept}
              multiple={false}
              maxFiles={1}
              maxSizeBytes={MAX_SIZE_BYTES}
              onFiles={(files) => {
                conversion.setInputFiles(files);
                onUpload();
              }}
            />
          ) : (
            <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-bold">Selected image</div>
                <button
                  type="button"
                  className="text-sm text-[#6b6760] underline underline-offset-4 hover:text-[#1c1a14]"
                  onClick={() => {
                    conversion.reset();
                    resetUploadFlow();
                  }}
                >
                  Clear
                </button>
              </div>

              <ul className="mt-3 divide-y divide-[#ede8df] overflow-hidden rounded-xl border border-[#d4cfc4] bg-white">
                <li className="flex items-center justify-between gap-3 px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{conversion.inputFiles[0]?.name}</div>
                    <div className="text-xs text-[#6b6760]">{formatFileSize(conversion.inputFiles[0]!.size)}</div>
                  </div>
                  <RemoveButton
                    onClick={() => {
                      conversion.setInputFiles([]);
                      resetUploadFlow();
                    }}
                  />
                </li>
              </ul>

              <div className="mt-3">
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full border border-[#d4cfc4] px-4 py-2 text-xs font-semibold text-[#1c1a14] transition hover:bg-[#f7f3ec]"
                  onClick={() => replaceInputRef.current?.click()}
                >
                  Change image
                </button>
                <input
                  ref={replaceInputRef}
                  type="file"
                  className="hidden"
                  accept={acceptAttr}
                  onChange={(event) => {
                    const nextFile = event.currentTarget.files?.[0] ?? null;
                    event.currentTarget.value = "";
                    if (!nextFile || nextFile.size > MAX_SIZE_BYTES) return;
                    conversion.setInputFiles([nextFile]);
                    onUpload();
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {hasInputFile ? (
          <div ref={optionsRef} className="mt-6 mx-auto grid max-w-5xl grid-cols-1 gap-6">
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div>
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Compression level</div>
              <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
                <div className="text-sm font-medium">Exact target size</div>
                <div className="mt-1 text-xs text-[#6b6760]">
                  Enter a size and the backend will try to generate output at or below that size.
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <div className="text-xs text-[#6b6760]">Target size (KB)</div>
                    <input
                      type="number"
                      min={20}
                      value={targetSizeKbInput}
                      onChange={(event) => setTargetSizeKbInput(event.currentTarget.value)}
                      onBlur={() => {
                        if (parsedTargetSizeKb !== null) setTargetSizeKbInput(String(parsedTargetSizeKb));
                      }}
                      placeholder="Enter target size in KB"
                      className="mt-1 w-full rounded-xl border border-[#d4cfc4] bg-white px-3 py-2 text-sm"
                    />
                  </label>

                  <div className="text-xs text-[#6b6760] sm:pt-6">
                    Expected final output: {usesExactTargetSize
                      ? `<= ${formatFileSize(Math.round(parsedTargetSizeKb * 1024))}`
                      : "Managed by quality"}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-[#ede8df]" />
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#6b6760]">OR</span>
                <span className="h-px flex-1 bg-[#ede8df]" />
              </div>

              <div className="mt-5 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
                <div className="text-sm font-medium">Quality</div>
                <div className="mt-2 text-sm text-[#6b6760]">{qualityPercent}%</div>
                <input
                  type="range"
                  min={20}
                  max={95}
                  step={1}
                  value={qualityPercent}
                  onChange={(event) => {
                    if (usesExactTargetSize) setTargetSizeKbInput("");
                    setQualityPercent(Number(event.currentTarget.value));
                  }}
                  className="mt-3 w-full accent-[#e8672a]"
                />
              </div>

              <div className="mt-5 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
                <div className="text-sm font-medium">Dimensions</div>
                <div className="mt-1 text-xs text-[#6b6760]">Choose a preset or select Custom.</div>

                <div className="mt-3">
                  <AppDropdown
                    value={presetKey}
                    onChange={(value) => setPresetKey(value)}
                    ariaLabel="Preset sizes"
                    options={presets.map((preset) => ({
                      value: preset.key,
                      label: preset.title,
                      helper: preset.helper,
                    }))}
                    buttonClassName="inline-flex w-full items-center justify-between gap-2 rounded-xl border border-[#d4cfc4] bg-white px-3 py-2 text-left text-sm font-semibold text-[#1c1a14] shadow-[0_1px_0_rgba(0,0,0,0.02)] transition hover:border-[#e8672a]/55 focus:outline-none focus:ring-2 focus:ring-[#e8672a]/25"
                    menuClassName="z-30 w-full overflow-hidden rounded-xl border border-[#d4cfc4] bg-white p-1.5 shadow-[0_12px_28px_rgba(28,26,20,0.14)]"
                    renderButtonContent={(selected) => (
                      <span className="min-w-0">
                        <span className="block truncate">{selected.label}</span>
                        <span className="block truncate text-xs font-medium text-[#6b6760]">{selected.helper}</span>
                      </span>
                    )}
                    renderOptionContent={(option, active) => (
                      <span className="min-w-0">
                        <span className="block truncate">{option.label}</span>
                        <span className={"block truncate text-xs font-medium " + (active ? "text-[#f7f3ec]/85" : "text-[#6b6760]")}>{option.helper}</span>
                      </span>
                    )}
                  />
                </div>

                {presetKey === "custom" ? (
                  <div className="mt-3">
                    <label className="mb-3 inline-flex items-center gap-2 text-sm text-[#6b6760]">
                      <input
                        type="checkbox"
                        checked={lockAspect}
                        onChange={(event) => setLockAspect(event.currentTarget.checked)}
                        className="accent-[#e8672a]"
                      />
                      Lock aspect ratio
                    </label>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="block">
                        <div className="text-xs text-[#6b6760]">Width</div>
                        <input
                          type="number"
                          min={1}
                          value={customWidthInput}
                          onChange={(event) => {
                            const raw = event.currentTarget.value;
                            setCustomWidthInput(raw);
                            const nextWidth = Number(raw);
                            if (!Number.isFinite(nextWidth) || nextWidth <= 0) return;
                            setCustomWidth(nextWidth);
                            if (lockAspect) {
                              const nextHeight = Math.round(nextWidth / Math.max(0.0001, aspectRatio));
                              setCustomHeight(nextHeight);
                              setCustomHeightInput(String(nextHeight));
                            }
                          }}
                          onBlur={() => {
                            const parsed = Number(customWidthInput);
                            const next = Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : customWidth;
                            setCustomWidth(next);
                            setCustomWidthInput(String(next));
                          }}
                          className="mt-1 w-full rounded-xl border border-[#d4cfc4] bg-white px-3 py-2 text-sm"
                        />
                      </label>

                      <label className="block">
                        <div className="text-xs text-[#6b6760]">Height</div>
                        <input
                          type="number"
                          min={1}
                          value={customHeightInput}
                          onChange={(event) => {
                            const raw = event.currentTarget.value;
                            setCustomHeightInput(raw);
                            const nextHeight = Number(raw);
                            if (!Number.isFinite(nextHeight) || nextHeight <= 0) return;
                            setCustomHeight(nextHeight);
                            if (lockAspect) {
                              const nextWidth = Math.round(nextHeight * aspectRatio);
                              setCustomWidth(nextWidth);
                              setCustomWidthInput(String(nextWidth));
                            }
                          }}
                          onBlur={() => {
                            const parsed = Number(customHeightInput);
                            const next = Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : customHeight;
                            setCustomHeight(next);
                            setCustomHeightInput(String(next));
                          }}
                          className="mt-1 w-full rounded-xl border border-[#d4cfc4] bg-white px-3 py-2 text-sm"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 text-xs text-[#6b6760]">
                    Using {selectedPreset.width} x {selectedPreset.height}px
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 3</div>
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={!conversion.canRun}
                    onClick={runCompression}
                    className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-9 py-3.5 text-lg font-semibold text-white transition hover:bg-[#ff8c5a] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Compress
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

                {conversion.status === "running" ? (
                  <div className="mt-4">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#ede8df]">
                      <div className="h-full bg-[#e8672a] transition-[width]" style={{ width: `${conversion.progress}%` }} />
                    </div>
                    <div className="mt-2 text-center text-sm text-[#6b6760]">
                      Compressing... {conversion.progress}%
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
                          <button
                            type="button"
                            className="rounded-full bg-[#2a7a5e] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                            onClick={() => downloadBlob(out.blob, out.filename)}
                          >
                            Download
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
