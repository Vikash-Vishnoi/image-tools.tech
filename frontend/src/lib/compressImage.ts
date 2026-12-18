export type CompressOptions = {
  targetSizeMB: number;
  quality: number;
  maxWidth: number;
};

export type CompressedOutput = {
  file: File;
  originalBytes: number;
  compressedBytes: number;
};

export type CompressToTargetOptions = {
  targetBytes: number;
  maxWidth: number;
  maxIterations?: number;
  minQuality?: number;
  maxQuality?: number;
};

export type CompressToTargetOutput = CompressedOutput & {
  metTarget: boolean;
  chosenQuality: number;
  targetBytes: number;
};

import { compressToTarget } from "@/lib/compressCore";
import { clamp, extFromMime, replaceExt } from "@/lib/imageEngineUtils";

type WorkerResult = { blob: Blob; chosenQuality: number; metTarget: boolean };

function abortError(): DOMException {
  return new DOMException("Aborted", "AbortError");
}

function workersSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof Worker === "function" &&
    typeof OffscreenCanvas === "function"
  );
}

async function getCompressPool() {
  const { getWorkerPool } = await import("@/lib/workerPool");
  return getWorkerPool<object, WorkerResult>(
    "compress-image-target",
    () => new Worker(new URL("./compressImageTarget.worker.ts", import.meta.url))
  );
}

// ─── Main-thread fallback (only used when Workers/OffscreenCanvas are missing) ───

async function drawBaseCanvas(
  file: File,
  maxWidth: number,
  fillWhite: boolean,
  signal: AbortSignal
): Promise<HTMLCanvasElement> {
  if (signal.aborted) throw abortError();

  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, maxWidth / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported in this browser");

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    if (fillWhite) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(bitmap, 0, 0, w, h);
    return canvas;
  } finally {
    bitmap.close();
  }
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Failed to encode image"))),
      type,
      clamp(quality, 0.05, 0.98)
    );
  });
}

function scaledCanvas(base: HTMLCanvasElement, scale: number): HTMLCanvasElement {
  const minScale = Math.min(1, 320 / Math.max(base.width, base.height));
  const s = Math.max(minScale, scale);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(base.width * s));
  canvas.height = Math.max(1, Math.round(base.height * s));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported in this browser");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(base, 0, 0, canvas.width, canvas.height);
  return canvas;
}

// ─── Quality mode ──────────────────────────────────────────────────────────────

function outputMimeFor(file: File): "image/jpeg" | "image/webp" {
  const inputMime = (file.type || "").toLowerCase();
  if (inputMime === "image/webp" || inputMime === "image/png") return "image/webp";
  return "image/jpeg";
}

export async function compressImage(args: {
  file: File;
  options: CompressOptions;
  signal: AbortSignal;
  onProgress?: (percent: number) => void;
}): Promise<CompressedOutput> {
  const { file, options, signal, onProgress } = args;

  if (signal.aborted) throw abortError();

  const quality = clamp(options.quality, 0.05, 1);
  const targetBytes = Math.round(clamp(options.targetSizeMB, 0.05, 50) * 1024 * 1024);
  const maxWidth = clamp(options.maxWidth, 320, 30000);
  const mimeType = outputMimeFor(file);

  onProgress?.(10);

  let blob: Blob;

  if (workersSupported()) {
    try {
      const pool = await getCompressPool();
      const data = await pool.run(
        { mode: "quality", file, maxWidth, mimeType, quality, targetBytes },
        { signal, onProgress }
      );
      blob = data.blob;
    } catch {
      if (signal.aborted) throw abortError();
      blob = await compressQualityMain({ file, maxWidth, mimeType, quality, targetBytes, signal });
    }
  } else {
    blob = await compressQualityMain({ file, maxWidth, mimeType, quality, targetBytes, signal });
  }

  if (signal.aborted) throw abortError();
  onProgress?.(100);

  const outFile = new File([blob], replaceExt(file.name, extFromMime(mimeType)), { type: mimeType });
  return { file: outFile, originalBytes: file.size, compressedBytes: outFile.size };
}

async function compressQualityMain(args: {
  file: File;
  maxWidth: number;
  mimeType: "image/jpeg" | "image/webp";
  quality: number;
  targetBytes: number;
  signal: AbortSignal;
}): Promise<Blob> {
  const { file, maxWidth, mimeType, quality, targetBytes, signal } = args;

  const canvas = await drawBaseCanvas(file, maxWidth, mimeType === "image/jpeg", signal);
  let blob = await canvasToBlob(canvas, mimeType, quality);

  if (targetBytes > 0 && blob.size > targetBytes) {
    const adjusted = clamp(quality * Math.sqrt(targetBytes / blob.size), 0.05, quality);
    if (adjusted < quality - 0.01) {
      blob = await canvasToBlob(canvas, mimeType, adjusted);
    }
  }

  return blob;
}

// ─── Exact target size mode ────────────────────────────────────────────────────

export async function compressImageToTargetBytes(args: {
  file: File;
  options: CompressToTargetOptions;
  signal: AbortSignal;
  onProgress?: (percent: number) => void;
}): Promise<CompressToTargetOutput> {
  const { file, options, signal, onProgress } = args;

  if (signal.aborted) throw abortError();

  const targetBytes = Math.max(1024, Math.round(options.targetBytes));
  const maxWidth = clamp(Math.round(options.maxWidth), 320, 30000);
  const maxEncodes = Math.max(4, Math.min(10, Math.round(options.maxIterations ?? 6)));
  const minQuality = clamp(options.minQuality ?? 0.1, 0.05, 0.95);
  const maxQuality = clamp(options.maxQuality ?? 0.95, minQuality, 0.98);

  let result: WorkerResult;

  if (workersSupported()) {
    try {
      const pool = await getCompressPool();
      result = await pool.run(
        { mode: "target", file, maxWidth, targetBytes, minQuality, maxQuality, maxEncodes },
        { signal, onProgress }
      );
    } catch {
      if (signal.aborted) throw abortError();
      result = await compressTargetMain({ file, maxWidth, targetBytes, minQuality, maxQuality, maxEncodes, signal, onProgress });
    }
  } else {
    result = await compressTargetMain({ file, maxWidth, targetBytes, minQuality, maxQuality, maxEncodes, signal, onProgress });
  }

  const outFile = new File([result.blob], replaceExt(file.name, extFromMime("image/jpeg")), {
    type: "image/jpeg",
  });

  return {
    file: outFile,
    originalBytes: file.size,
    compressedBytes: outFile.size,
    metTarget: result.metTarget,
    chosenQuality: clamp(result.chosenQuality, 0.05, 0.98),
    targetBytes,
  };
}

async function compressTargetMain(args: {
  file: File;
  maxWidth: number;
  targetBytes: number;
  minQuality: number;
  maxQuality: number;
  maxEncodes: number;
  signal: AbortSignal;
  onProgress?: (percent: number) => void;
}): Promise<WorkerResult> {
  const { file, maxWidth, targetBytes, minQuality, maxQuality, maxEncodes, signal, onProgress } = args;

  const base = await drawBaseCanvas(file, maxWidth, true, signal);
  const result = await compressToTarget({
    targetBytes,
    minQuality,
    maxQuality,
    maxEncodes,
    onProgress,
    throwIfAborted: () => {
      if (signal.aborted) throw abortError();
    },
    makeSurface: async (scale) => {
      const canvas = scale >= 0.999 ? base : scaledCanvas(base, scale);
      return {
        encode: (quality) => canvasToBlob(canvas, "image/jpeg", quality),
        dispose: () => {},
      };
    },
  });

  return { blob: result.blob, chosenQuality: result.quality, metTarget: result.metTarget };
}
