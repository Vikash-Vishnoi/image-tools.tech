/// <reference lib="webworker" />

export {};

import { compressToTarget } from "@/lib/compressCore";
import { clamp } from "@/lib/workerUtils";

type TargetPayload = {
  mode: "target";
  file: File;
  maxWidth: number;
  targetBytes: number;
  minQuality: number;
  maxQuality: number;
  maxEncodes: number;
};

type QualityPayload = {
  mode: "quality";
  file: File;
  maxWidth: number;
  mimeType: "image/jpeg" | "image/webp";
  quality: number;
  targetBytes: number;
};

type WorkerRequest = {
  type: "run";
  jobId: number;
  payload: TargetPayload | QualityPayload;
};

function post(message: Record<string, unknown>): void {
  (self as unknown as Worker).postMessage(message);
}

/** Decode once and draw into a canvas capped at `maxWidth` on its longest side. */
async function prepareBaseCanvas(
  file: File,
  maxWidth: number,
  fillWhite: boolean
): Promise<OffscreenCanvas> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, maxWidth / Math.max(bitmap.width, bitmap.height));
    const outW = Math.max(1, Math.round(bitmap.width * scale));
    const outH = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = new OffscreenCanvas(outW, outH);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported in this browser");

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    if (fillWhite) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, outW, outH);
    }
    ctx.drawImage(bitmap, 0, 0, outW, outH);
    return canvas;
  } finally {
    bitmap.close();
  }
}

function scaledCopy(base: OffscreenCanvas, scale: number, fillWhite: boolean): OffscreenCanvas {
  // Never go below ~320px on the longest side.
  const minScale = Math.min(1, 320 / Math.max(base.width, base.height));
  const s = Math.max(minScale, scale);
  const w = Math.max(1, Math.round(base.width * s));
  const h = Math.max(1, Math.round(base.height * s));

  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported in this browser");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  if (fillWhite) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(base, 0, 0, w, h);
  return canvas;
}

async function runTarget(jobId: number, payload: TargetPayload): Promise<void> {
  const base = await prepareBaseCanvas(payload.file, payload.maxWidth, true);

  const result = await compressToTarget({
    targetBytes: payload.targetBytes,
    minQuality: payload.minQuality,
    maxQuality: payload.maxQuality,
    maxEncodes: payload.maxEncodes,
    onProgress: (percent) => post({ type: "progress", jobId, percent }),
    makeSurface: async (scale) => {
      const canvas = scale >= 0.999 ? base : scaledCopy(base, scale, true);
      return {
        encode: (quality) =>
          canvas.convertToBlob({ type: "image/jpeg", quality: clamp(quality, 0.05, 0.98) }),
        dispose: () => {},
      };
    },
  });

  post({
    type: "done",
    jobId,
    result: {
      blob: result.blob,
      chosenQuality: result.quality,
      metTarget: result.metTarget,
    },
  });
}

async function runQuality(jobId: number, payload: QualityPayload): Promise<void> {
  const { mimeType, targetBytes } = payload;
  const quality = clamp(payload.quality, 0.05, 0.98);

  const base = await prepareBaseCanvas(payload.file, payload.maxWidth, mimeType === "image/jpeg");
  post({ type: "progress", jobId, percent: 40 });

  let blob = await base.convertToBlob({ type: mimeType, quality });

  // One adaptive retry when the result overshoots the size we were aiming for.
  if (targetBytes > 0 && blob.size > targetBytes) {
    const adjusted = clamp(quality * Math.sqrt(targetBytes / blob.size), 0.05, quality);
    if (adjusted < quality - 0.01) {
      post({ type: "progress", jobId, percent: 70 });
      blob = await base.convertToBlob({ type: mimeType, quality: adjusted });
    }
  }

  post({ type: "done", jobId, result: { blob, chosenQuality: quality, metTarget: blob.size <= targetBytes } });
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;
  if (!message || message.type !== "run") return;

  const { jobId, payload } = message;

  try {
    if (payload.mode === "quality") {
      await runQuality(jobId, payload);
    } else {
      await runTarget(jobId, payload);
    }
  } catch (caught) {
    const msg =
      caught instanceof Error ? caught.message :
      typeof caught === "string" ? caught :
      "Compression failed";
    post({ type: "error", jobId, message: msg });
  }
};
