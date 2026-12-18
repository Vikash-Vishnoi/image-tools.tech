/// <reference lib="webworker" />

/**
 * encodeWorker.ts
 *
 * OffscreenCanvas-based encode worker.
 * Handles both fixed-resize and format-convert operations off the main thread.
 *
 * Supported operations:
 *   - "encode"  → decode file → optionally resize → encode to target mime
 *   - "resize"  → decode file → resize (with optional sharpen) → encode
 *
 * All messages include jobId for multiplexing via workerPool.ts.
 */

export {};

// ---------- inbound message types ----------

import { clamp } from "@/lib/workerUtils";

type EncodePayload = {
  op: "encode";
  file: File;
  mimeType: string;   // "image/jpeg" | "image/png" | "image/webp"
  quality?: number;   // 0..1, undefined for lossless png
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

// ---------- helpers ----------

/**
 * Decode a File to an OffscreenCanvas-drawn bitmap.
 * Uses createImageBitmap which is available in all modern browsers and Workers.
 */
async function fileToOffscreenCanvas(
  file: File,
  outW: number,
  outH: number,
  fillWhite: boolean,
  sharpenAmount: number,
): Promise<OffscreenCanvas> {
  const bitmap = await createImageBitmap(file, {
    resizeWidth: outW,
    resizeHeight: outH,
    resizeQuality: "high",
  });

  const canvas = new OffscreenCanvas(outW, outH);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("OffscreenCanvas 2d context not available");
  }

  if (fillWhite) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, outW, outH);
  } else {
    ctx.clearRect(0, 0, outW, outH);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, outW, outH);
  bitmap.close();

  if (sharpenAmount > 0) {
    applySharpenOffscreen(ctx, outW, outH, sharpenAmount);
  }

  return canvas;
}

/**
 * Unsharp-mask sharpen kernel — lifted from resizeImage.ts main thread impl.
 */
function applySharpenOffscreen(
  ctx: OffscreenCanvasRenderingContext2D,
  width: number,
  height: number,
  amount: number,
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

// ---------- entry point ----------

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { type, jobId, payload } = event.data;
  if (type !== "run") return;

  try {
    let blob: Blob;

    if (payload.op === "encode") {
      // ── Format convert (no resize): decode native size → encode ──
      const { file, mimeType, quality, fillWhite = false } = payload;

      if (mimeType === "image/avif") {
        // AVIF: use @jsquash/avif wasm encoder (DOM-free, runs fine in Workers).
        const bmp = await createImageBitmap(file);
        const { width, height } = bmp;
        const offscreen = new OffscreenCanvas(width, height);
        const ctx2d = offscreen.getContext("2d");
        if (!ctx2d) { bmp.close(); throw new Error("OffscreenCanvas 2d not available"); }
        ctx2d.drawImage(bmp, 0, 0);
        bmp.close();
        const imageData = ctx2d.getImageData(0, 0, width, height);

        const avifEnc = await import("@jsquash/avif/codec/enc/avif_enc.js");
        const { defaultOptions } = await import("@jsquash/avif/meta");
        const { initEmscriptenModule } = await import("@jsquash/avif/utils");
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mod: any = await initEmscriptenModule(avifEnc.default as any);
        const qualityVal = typeof quality === "number" ? Math.round(clamp(quality * 100, 0, 100)) : 60;
        const output = mod.encode(
          new Uint8Array(imageData.data.buffer as ArrayBuffer),
          width,
          height,
          { ...defaultOptions, quality: qualityVal }
        );
        blob = new Blob([output], { type: "image/avif" });

      } else {
        const bmp = await createImageBitmap(file);
        const outW = bmp.width;
        const outH = bmp.height;
        bmp.close();

        const canvas = await fileToOffscreenCanvas(file, outW, outH, fillWhite, 0);
        const q = typeof quality === "number" ? clamp(quality, 0.05, 0.98) : undefined;
        blob = await canvas.convertToBlob({ type: mimeType, quality: q });
      }

    } else {
      // ── Fixed resize: decode → resize → optional sharpen → encode ──
      const {
        file,
        width,
        height,
        mimeType,
        quality,
        sharpenAmount = 0,
      } = payload;

      // Detect downscale ratio to decide whether to sharpen
      const srcBmp = await createImageBitmap(file);
      const srcW = srcBmp.width;
      const srcH = srcBmp.height;
      srcBmp.close();

      const downscaleRatio = Math.max(srcW / width, srcH / height);
      const effectiveSharpen = downscaleRatio > 1.2 ? sharpenAmount : 0;

      const canvas = await fileToOffscreenCanvas(file, width, height, false, effectiveSharpen);
      const q = typeof quality === "number" ? clamp(quality, 0.05, 0.98) : undefined;
      blob = await canvas.convertToBlob({ type: mimeType, quality: q });
    }

    self.postMessage({ type: "done", jobId, result: { blob } });

  } catch (caught) {
    const msg =
      caught instanceof Error ? caught.message :
      typeof caught === "string" ? caught :
      "Encode failed";
    self.postMessage({ type: "error", jobId, message: msg });
  }
};
