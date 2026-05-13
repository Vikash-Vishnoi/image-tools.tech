"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { LazyAppDropdown as AppDropdown } from "@/components/LazyAppDropdown";
import { useUploadFlowScroll } from "@/hooks/useUploadFlowScroll";
import { runBackendConversion } from "@/lib/backendConversion";
import {
  DEFAULT_IMAGE_ACCEPT,
  IMAGE_DIMENSION_PRESETS,
  MAX_BACKEND_FILE_BYTES,
  getDisplayHeading,
  getImageDimensions,
  normalizeTargetSizeKb,
  type ImageDimensionPresetKey,
} from "@/lib/conversionUi";
import { downloadBlob, formatFileSize, shareFileToWhatsApp } from "@/lib/utils";


const RemoveButton = dynamic(
  () => import("@/components/RemoveButton").then((mod) => mod.RemoveButton),
  { ssr: false }
);

export type ResizeImageClientProps = {
  fixedTargetKb?: number;
  hideTargetSizeBox?: boolean;
  defaultPresetKey?: ImageDimensionPresetKey;
  title?: string;
  description?: string;
  inputLabel?: string;
  accept?: string[];
  uploadHelperText?: string;
};

export function ResizeImageClient({
  fixedTargetKb,
  hideTargetSizeBox = false,
  defaultPresetKey = "custom",
  title = "Image Resizer with Preset Dimensions",
  description =
    "Resize images by pixels or pick a preset size (passport photo, Aadhaar, WhatsApp DP, Instagram, Facebook cover). Optionally target a file size like 200KB.",
  inputLabel = "Upload images",
  accept: acceptProp,
  uploadHelperText,
}: ResizeImageClientProps = {}) {
<<<<<<< HEAD
  const conversion = useConversion();
  const headingTitle = getDisplayHeading(title);
  const addMoreInputRef = useRef<HTMLInputElement | null>(null);
  const probedFirstFileKeyRef = useRef<string>("");
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();
=======
  const [inputFiles, setInputFiles] = useState<File[]>([]);
  const headingTitle = useMemo(() => getDisplayHeading(title), [title]);
  const addMoreInputRef = useRef<HTMLInputElement | null>(null);
  const probedFirstFileKeyRef = useRef<string>("");
  const { optionsRef, onUpload, resetUploadFlow } = useUploadFlowScroll();
  const canSubmit = inputFiles.length > 0;

  const presets = useMemo<Preset[]>(() => {
    const dpi = 300;
    return [
      {
        key: "passport-standard",
        title: "Passport photo",
        width: 413,
        height: 531,
        helper: "35×45mm (413×531px @ 300dpi)",
      },
      {
        key: "aadhar",
        title: "Aadhar card photo",
        width: mmToPx(35, dpi),
        height: mmToPx(35, dpi),
        helper: "35×35mm (413×413px @ 300dpi)",
      },
      {
        key: "whatsapp-dp",
        title: "WhatsApp DP",
        width: 500,
        height: 500,
        helper: "500×500px",
      },
      {
        key: "instagram",
        title: "Instagram post",
        width: 1080,
        height: 1080,
        helper: "1080×1080px",
      },
      {
        key: "instagram-story",
        title: "Instagram story / reel",
        width: 1080,
        height: 1920,
        helper: "1080×1920px",
      },
      {
        key: "youtube-thumbnail",
        title: "YouTube thumbnail",
        width: 1280,
        height: 720,
        helper: "1280×720px",
      },
      {
        key: "facebook-post",
        title: "Facebook post",
        width: 1200,
        height: 630,
        helper: "1200×630px",
      },
      {
        key: "facebook-cover",
        title: "Facebook cover",
        width: 820,
        height: 312,
        helper: "820×312px",
      },
      {
        key: "signature",
        title: "Signature upload",
        width: 400,
        height: 150,
        helper: "400×150px",
      },
      {
        key: "photo-2x2",
        title: "2×2 inch photo",
        width: 600,
        height: 600,
        helper: "600×600px @ 300dpi",
      },
      {
        key: "product-square",
        title: "Product image square",
        width: 1000,
        height: 1000,
        helper: "1000×1000px",
      },
      {
        key: "custom",
        title: "Custom",
        width: 1000,
        height: 1000,
        helper: "Set your own size",
      },
    ];
  }, []);

  const [presetKey, setPresetKey] = useState<PresetKey>(defaultPresetKey);
  const preset = presets.find((p) => p.key === presetKey) ?? presets[0];
>>>>>>> origin/main

  const [presetKey, setPresetKey] = useState<ImageDimensionPresetKey>(defaultPresetKey);
  const preset = IMAGE_DIMENSION_PRESETS.find((item) => item.key === presetKey) ?? IMAGE_DIMENSION_PRESETS[0]!;
  const [lockAspect, setLockAspect] = useState(false);
  const [customWidth, setCustomWidth] = useState<number>(preset.width);
  const [customHeight, setCustomHeight] = useState<number>(preset.height);
  const [customWidthInput, setCustomWidthInput] = useState<string>(String(preset.width));
  const [customHeightInput, setCustomHeightInput] = useState<string>(String(preset.height));
  const [aspectRatio, setAspectRatio] = useState<number>(preset.width / preset.height);
  const [targetKbInput, setTargetKbInput] = useState<string>(
    fixedTargetKb !== undefined ? String(Math.max(20, Math.round(fixedTargetKb))) : ""
  );

  const accept = useMemo(
    () =>
      acceptProp ?? [...DEFAULT_IMAGE_ACCEPT],
    [acceptProp]
  );
  const acceptAttr = useMemo(() => accept.join(","), [accept]);
  const helperText =
    uploadHelperText ??
    `You can select multiple images (JPG, PNG, WebP, AVIF, HEIC). Max file size ${formatFileSize(MAX_BACKEND_FILE_BYTES)} each.`;

  const target = useMemo(() => {
    if (presetKey !== "custom") return { width: preset.width, height: preset.height };
    return {
      width: Math.max(1, Math.round(customWidth)),
      height: Math.max(1, Math.round(customHeight)),
    };
  }, [customHeight, customWidth, preset.height, preset.width, presetKey]);

  const parsedTargetKb = useMemo(() => {
    if (fixedTargetKb !== undefined) {
      if (!Number.isFinite(fixedTargetKb)) return null;
      return Math.max(20, Math.round(fixedTargetKb));
    }

    const raw = targetKbInput.trim();
    if (!raw) return null;

    return normalizeTargetSizeKb(raw, { min: 20 });
  }, [fixedTargetKb, targetKbInput]);

  const usesTargetSize = parsedTargetKb !== null;
  const beforeBytes = useMemo(
    () => conversion.inputFiles.reduce((sum, file) => sum + file.size, 0),
    [conversion.inputFiles]
  );
  const afterBytes = useMemo(
    () => conversion.outputs.reduce((sum, out) => sum + out.blob.size, 0),
    [conversion.outputs]
  );

  useEffect(() => {
    let cancelled = false;
<<<<<<< HEAD
    const firstFile = conversion.inputFiles[0];
=======

    const firstFile = inputFiles[0];
>>>>>>> origin/main
    if (!firstFile) {
      probedFirstFileKeyRef.current = "";
      return;
    }

    if (presetKey !== "custom") {
      probedFirstFileKeyRef.current = "";
      return;
    }

    const firstFileKey = `${firstFile.name}:${firstFile.size}:${firstFile.lastModified}`;
    if (probedFirstFileKeyRef.current === firstFileKey) return;
    probedFirstFileKeyRef.current = firstFileKey;

    const probeTimer = window.setTimeout(() => {
      void (async () => {
        const dims = await getImageDimensions(firstFile);
        if (!dims || cancelled) return;

        setCustomWidth(dims.width);
        setCustomHeight(dims.height);
        setCustomWidthInput(String(dims.width));
        setCustomHeightInput(String(dims.height));
        setAspectRatio(dims.width / dims.height);
      })();
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(probeTimer);
    };
  }, [inputFiles, presetKey]);

<<<<<<< HEAD
  const selectPreset = (nextKey: ImageDimensionPresetKey) => {
=======
  const beforeBytes = useMemo(
    () => inputFiles.reduce((sum, file) => sum + file.size, 0),
    [inputFiles]
  );

  const selectPreset = (nextKey: PresetKey) => {
>>>>>>> origin/main
    setPresetKey(nextKey);
    const selected = IMAGE_DIMENSION_PRESETS.find((item) => item.key === nextKey);
    if (selected && nextKey !== "custom") {
      setCustomWidth(selected.width);
      setCustomHeight(selected.height);
      setCustomWidthInput(String(selected.width));
      setCustomHeightInput(String(selected.height));
      setAspectRatio(selected.width / selected.height);
    }
  };

  const runResize = async () => {
    await conversion.run(({ files, signal, onProgress }) =>
      runBackendConversion({
        files,
        signal,
        onProgress,
        operation: {
          kind: "resize",
          width: target.width,
          height: target.height,
          fit: "fill",
          targetKb: parsedTargetKb ?? undefined,
          outputFormat: usesTargetSize ? undefined : "source",
        },
      })
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2 text-center sm:space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#d4cfc4] bg-[#ede8df] px-4 py-2 text-xs font-semibold text-[#6b6760]">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e8672a] text-white">*</span>
          Backend-powered resize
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
          {inputFiles.length === 0 ? (
            <FileUploader
              label={inputLabel}
              helperText={helperText}
              hideHelperTextOnMobile
              accept={accept}
              multiple
              maxFiles={20}
              maxSizeBytes={MAX_BACKEND_FILE_BYTES}
              onFiles={(files) => {
<<<<<<< HEAD
                const merged = [...conversion.inputFiles, ...files];
                conversion.setInputFiles(merged.slice(0, 20));
=======
                const merged = [...inputFiles, ...files];
                const nextFiles = merged.slice(0, 20);
                setInputFiles(nextFiles);
>>>>>>> origin/main
                onUpload();
              }}
            />
          ) : (
            <div className="rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <div className="flex items-center justify-between gap-3">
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
<<<<<<< HEAD
                {conversion.inputFiles.length} files - {formatFileSize(beforeBytes)}
=======
                {inputFiles.length} files · {formatFileSize(beforeBytes)}
>>>>>>> origin/main
              </div>

              <ul className="mt-3 max-h-56 divide-y divide-[#ede8df] overflow-auto rounded-xl border border-[#d4cfc4] bg-white">
                {inputFiles.map((file, index) => (
                  <li key={`${file.name}-${file.size}-${index}`} className="flex items-center justify-between gap-3 px-3 py-2.5">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{file.name}</div>
                      <div className="text-xs text-[#6b6760]">{formatFileSize(file.size)}</div>
                    </div>
                    <RemoveButton
                      onClick={() => {
<<<<<<< HEAD
                        const nextFiles = conversion.inputFiles.filter((_, fileIndex) => fileIndex !== index);
                        conversion.setInputFiles(nextFiles);
                        if (nextFiles.length === 0) resetUploadFlow();
=======
                        const nextFiles = inputFiles.filter((_, fileIndex) => fileIndex !== index);
                        setInputFiles(nextFiles);
                        if (nextFiles.length === 0) {
                          resetUploadFlow();
                        }
>>>>>>> origin/main
                      }}
                    />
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

<<<<<<< HEAD
                    const allowed = pickedFiles.filter((file) => file.size <= MAX_BACKEND_FILE_BYTES);
                    const merged = [...conversion.inputFiles, ...allowed];
                    conversion.setInputFiles(merged.slice(0, 20));
=======
                    const allowed = pickedFiles.filter((file) => file.size <= MAX_SIZE_BYTES);
                    if (allowed.length === 0) return;

                    const merged = [...inputFiles, ...allowed];
                    const capped = merged.slice(0, 20);
                    setInputFiles(capped);
>>>>>>> origin/main
                    onUpload();
                  }}
                />
              </div>
            </div>
          )}
        </div>

<<<<<<< HEAD
        {conversion.inputFiles.length > 0 ? (
          <div ref={optionsRef} className="mt-6 mx-auto grid max-w-5xl grid-cols-1 gap-6">
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div>
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Preset sizes</div>
              <div className="mt-3 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
                <AppDropdown
                  value={presetKey}
                  onChange={selectPreset}
                  ariaLabel="Preset sizes"
                  options={IMAGE_DIMENSION_PRESETS.map((item) => ({
                    value: item.key,
                    label: item.title,
                    helper: item.helper,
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
                <div className="mt-2 text-xs text-[#6b6760]">{preset.helper}</div>
              </div>

              {presetKey === "custom" ? (
                <div className="mt-5 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-medium">Custom size (px)</div>
                    <label className="inline-flex items-center gap-2 text-sm text-[#6b6760]">
                      <input
                        type="checkbox"
                        checked={lockAspect}
                        onChange={(event) => setLockAspect(event.currentTarget.checked)}
                        className="accent-[#e8672a]"
                      />
                      Lock aspect ratio
                    </label>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                            const nextHeight = Math.round(nextWidth / aspectRatio);
                            setCustomHeight(nextHeight);
                            setCustomHeightInput(String(nextHeight));
                          } else {
                            setAspectRatio(nextWidth / Math.max(1, customHeight));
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
                          } else {
                            setAspectRatio(Math.max(1, customWidth) / nextHeight);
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
              ) : null}

              {!hideTargetSizeBox ? (
                <div className="mt-5 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
                  <div className="text-sm font-medium">Resize to exact file size (optional)</div>
                  <div className="mt-1 text-xs text-[#6b6760]">
                    Enter a size to target that output; leave blank to only resize dimensions.
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="block">
                      <div className="text-xs text-[#6b6760]">Target (KB)</div>
                      <input
                        type="number"
                        min={20}
                        value={targetKbInput}
                        onChange={(event) => setTargetKbInput(event.currentTarget.value)}
                        onBlur={() => {
                          if (parsedTargetKb !== null) setTargetKbInput(String(parsedTargetKb));
                        }}
                        placeholder="Enter target size in KB"
                        className="mt-1 w-full rounded-xl border border-[#d4cfc4] bg-white px-3 py-2 text-sm"
                      />
                    </label>

                    <div className="text-xs text-[#6b6760] sm:pt-6">
                      {usesTargetSize ? "Output: JPEG" : "Output: Original format"}
                    </div>
                  </div>
                </div>
              ) : null}
=======
  {inputFiles.length > 0 ? <div className="mt-6 mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 2</div> : null}

        {inputFiles.length > 0 ? (
        <div ref={optionsRef} className="mt-6 mx-auto grid max-w-5xl grid-cols-1 gap-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#6b6760]">Preset sizes</div>
            <div className="mt-3 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <AppDropdown
                value={presetKey}
                onChange={selectPreset}
                ariaLabel="Preset sizes"
                options={presets.map((p) => ({
                  value: p.key,
                  label: p.title,
                  helper: p.helper,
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
              <div className="mt-2 text-xs text-[#6b6760]">{preset.helper}</div>
>>>>>>> origin/main
            </div>

            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ember-ink)]">Step 3</div>
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
<<<<<<< HEAD
                    disabled={!conversion.canRun}
                    onClick={runResize}
=======
                    disabled={!canSubmit}
>>>>>>> origin/main
                    className="inline-flex items-center justify-center rounded-full bg-[#e8672a] px-9 py-3.5 text-lg font-semibold text-white transition hover:bg-[#ff8c5a] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Resize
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
                </div>

                {conversion.status === "running" ? (
                  <div className="mt-4">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#ede8df]">
                      <div className="h-full bg-[#e8672a] transition-[width]" style={{ width: `${conversion.progress}%` }} />
                    </div>
                    <div className="mt-2 text-center text-sm text-[#6b6760]">
                      Resizing... {conversion.progress}%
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
                      <div className="mt-1 text-sm text-[var(--forest-ink)]">
                        Output dimensions: {target.width} x {target.height}px
                      </div>
                      {usesTargetSize ? (
                        <div className="mt-1 text-xs text-[var(--forest-ink)]">
                          Target: {formatFileSize(Math.round(parsedTargetKb * 1024))} (JPEG)
                        </div>
                      ) : null}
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
              </div>
=======
                </div>
                <div className="mt-4 rounded-xl border border-[#d4cfc4] bg-[#fffdf9] p-3 text-sm text-[#6b6760]">
                  Resizing runs on the backend once it is connected. The UI keeps your chosen sizes ready.
                </div>
>>>>>>> origin/main
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
