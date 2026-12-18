/// <reference lib="webworker" />

/**
 * encodeWorker.ts
 *
 * OffscreenCanvas-based encode worker. Handles format conversion and fixed-size
 * resizing off the main thread.
 *
 *   - "encode" → decode a file (or raw RGBA frame) → encode to the target mime
 *   - "resize" → decode file → resize (with optional sharpen) → encode
 *
 * All messages include jobId for multiplexing via workerPool.ts.
 */

export {};

import { clamp } from "@/lib/workerUtils";

type RawFrame = { data: Uint8ClampedArray; width: number; height: number };

type EncodePayload = {
  op: "encode";
  /** Either a file to decode, or an already-decoded RGBA frame (e.g. from HEIC). */
  file?: File;
  frame?: RawFrame;
  mimeType: string; // "image/jpeg" | "image/png" | "image/webp" | "image/avif"
  quality?: number; // 0..1, undefined for lossless png
  fillWhite?: boolean;
};

type ResizePayload = {
  op: "resize";
  file: File;
  width: number;
  height: number;
  mimeType: string;
  quality?: number;
  sharpenAmount?: number; // 0..1
};

type WorkerRequest = {
  type: "run";
  jobId: number;
  payload: EncodePayload | ResizePayload;
};

// ---------- AVIF ----------

type AvifEncoder = { encode: (data: Uint8Array, width: number, height: number, options: unknown) => Uint8Array };

let avifEncoderPromise: Promise<{ mod: AvifEncoder; defaults: Record<string, unknown> }> | null = null;

/** Instantiate the AVIF WASM module once per worker, not once per image. */
function getAvifEncoder() {
  if (!avifEncoderPromise) {
    avifEncoderPromise = (async () => {
      const avifEnc = await import("@jsquash/avif/codec/enc/avif_enc.js");
      const { defaultOptions } = await import("@jsquash/avif/meta");
      const { initEmscriptenModule } = await import("@jsquash/avif/utils");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mod = (await initEmscriptenModule(avifEnc.default as any)) as unknown as AvifEncoder;
      return { mod, defaults: defaultOptions as unknown as Record<string, unknown> };
    })().catch((error) => {
      avifEncoderPromise = null;
      throw error;
    });
  }
  return avifEncoderPromise;
}

/**
 * AVIF "quality 100" is near-lossless: it is very slow and produces files bigger
 * than the JPEG it came from. Map the 0..1 slider onto a sensible 20..80 range.
 */
function avifQualityFor(quality: number | undefined): number {
  if (typeof quality !== "number") return 60;
  return Math.round(20 + clamp(quality, 0, 1) * 60);
}

/** Encoder speed (0 slowest .. 10 fastest). Bigger images need a faster setting. */
function avifSpeedFor(width: number, height: number): number {
  const megapixels = (width * height) / 1_000_000;
  if (megapixels >= 8) return 8;
  if (megapixels >= 3) return 7;
  return 6;
}

async function encodeAvif(rgba: Uint8ClampedArray, width: number, height: number, quality?: number): Promise<Blob> {
  const { mod, defaults } = await getAvifEncoder();
  const output = mod.encode(new Uint8Array(rgba.buffer as ArrayBuffer, rgba.byteOffset, rgba.byteLength), width, height, {
    ...defaults,
    quality: avifQualityFor(quality),
    speed: avifSpeedFor(width, height),
  });
  return new Blob([new Uint8Array(output)], { type: "image/avif" });
}

// ---------- helpers ----------

function frameToCanvas(frame: RawFrame, fillWhite: boolean): OffscreenCanvas {
  const canvas = new OffscreenCanvas(frame.width, frame.height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("OffscreenCanvas 2d context not available");

  const imageData = new ImageData(
    new Uint8ClampedArray(frame.data.buffer as ArrayBuffer, frame.data.byteOffset, frame.data.byteLength),
    frame.width,
    frame.height
  );

  if (fillWhite) {
    // Flatten onto white: putImageData ignores compositing, so draw through a temp canvas.
    const temp = new OffscreenCanvas(frame.width, frame.height);
    temp.getContext("2d")!.putImageData(imageData, 0, 0);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, frame.width, frame.height);
    ctx.drawImage(temp, 0, 0);
  } else {
    ctx.putImageData(imageData, 0, 0);
  }

  return canvas;
}

async function fileToCanvas(file: File, fillWhite: boolean): Promise<OffscreenCanvas> {
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("OffscreenCanvas 2d context not available");

    if (fillWhite) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, bitmap.width, bitmap.height);
    }
    ctx.drawImage(bitmap, 0, 0);
    return canvas;
  } finally {
    bitmap.close();
  }
}

/**
 * Unsharp-mask sharpen kernel (used after big downscales).
 */
function applySharpenOffscreen(
  ctx: OffscreenCanvasRenderingContext2D,
  width: number,
  height: number,
  amount: number
): void {
  const a = clamp(amount, 0, 1) * 0.3;
  if (a <= 0) return;

  const imageData = ctx.getImageData(0, 0, width, height);
  const src = imageData.data;
  const out = new Uint8ClampedArray(src);

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      for (let c = 0; c < 3; c++) {
        const v =
          src[i + c]! * (1 + 4 * a) -
          a * (
            src[i - 4 + c]! +
            src[i + 4 + c]! +
            src[i - width * 4 + c]! +
            src[i + width * 4 + c]!
          );
        out[i + c] = Math.max(0, Math.min(255, Math.round(v)));
      }
    }
  }

  imageData.data.set(out);
  ctx.putImageData(imageData, 0, 0);
}

async function runEncode(payload: EncodePayload): Promise<Blob> {
  const { file, frame, mimeType, quality, fillWhite = false } = payload;

  if (mimeType === "image/avif") {
    if (frame) {
      // Decoded frames are opaque photos in practice; encode the pixels directly.
      return await encodeAvif(frame.data, frame.width, frame.height, quality);
    }

    if (!file) throw new Error("No image provided");
    const canvas = await fileToCanvas(file, false);
    const ctx = canvas.getContext("2d")!;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return await encodeAvif(imageData.data, canvas.width, canvas.height, quality);
  }

  const canvas = frame
    ? frameToCanvas(frame, fillWhite)
    : file
      ? await fileToCanvas(file, fillWhite)
      : null;
  if (!canvas) throw new Error("No image provided");

  const q = typeof quality === "number" ? clamp(quality, 0.05, 0.98) : undefined;
  return await canvas.convertToBlob({ type: mimeType, quality: q });
}

async function runResize(payload: ResizePayload): Promise<Blob> {
  const { file, width, height, mimeType, quality, sharpenAmount = 0 } = payload;

  // Decode the source once; use its size to decide whether sharpening helps.
  const source = await createImageBitmap(file);
  let scaled: ImageBitmap;
  let downscaleRatio: number;
  try {
    downscaleRatio = Math.max(source.width / width, source.height / height);
    scaled = await createImageBitmap(source, {
      resizeWidth: width,
      resizeHeight: height,
      resizeQuality: "high",
    });
  } finally {
    source.close();
  }

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    scaled.close();
    throw new Error("OffscreenCanvas 2d context not available");
  }

  if (mimeType === "image/jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(scaled, 0, 0, width, height);
  scaled.close();

  if (downscaleRatio > 1.2 && sharpenAmount > 0) {
    applySharpenOffscreen(ctx, width, height, sharpenAmount);
  }

  const q = typeof quality === "number" ? clamp(quality, 0.05, 0.98) : undefined;
  return await canvas.convertToBlob({ type: mimeType, quality: q });
}

// ---------- entry point ----------

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { type, jobId, payload } = event.data;
  if (type !== "run") return;

  try {
    const blob = payload.op === "encode" ? await runEncode(payload) : await runResize(payload);
    self.postMessage({ type: "done", jobId, result: { blob } });
  } catch (caught) {
    const msg =
      caught instanceof Error ? caught.message :
      typeof caught === "string" ? caught :
      "Encode failed";
    self.postMessage({ type: "error", jobId, message: msg });
  }
};
