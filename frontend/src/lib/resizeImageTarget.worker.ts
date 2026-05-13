/// <reference lib="webworker" />

export {};

type WorkerRequest = {
  type: "run";
  jobId: number;
  payload: {
    file: File;
    width: number;
    height: number;
    targetBytes: number;
    maxIterations: number;
  };
};

import { clamp } from "@/lib/workerUtils";

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;
  if (!message || message.type !== "run") return;

  const { jobId, payload } = message;
  const { file, width, height, targetBytes, maxIterations } = payload;

  try {
    const bitmap = await createImageBitmap(file);
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      bitmap.close();
      self.postMessage({ type: "error", jobId, message: "Canvas is not supported in this browser" });
      return;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    let lo = 0.2;
    let hi = 0.95;
    let bestBlob: Blob | null = null;
    let bestQuality = lo;
    let smallestBlob: Blob | null = null;
    let smallestQuality = lo;

    for (let i = 0; i < maxIterations; i += 1) {
      const mid = (lo + hi) / 2;
      const blob = await canvas.convertToBlob({
        type: "image/jpeg",
        quality: clamp(mid, 0.05, 0.98),
      });

      if (!smallestBlob || blob.size < smallestBlob.size) {
        smallestBlob = blob;
        smallestQuality = mid;
      }

      if (blob.size <= targetBytes) {
        bestBlob = blob;
        bestQuality = mid;
        lo = mid;
      } else {
        hi = mid;
      }

      self.postMessage({
        type: "progress",
        jobId,
        percent: Math.round(((i + 1) / maxIterations) * 100),
      });
    }

    const finalBlob = bestBlob ?? smallestBlob;
    const chosenQuality = clamp(bestBlob ? bestQuality : smallestQuality, 0.05, 0.98);

    if (!finalBlob) {
      self.postMessage({ type: "error", jobId, message: "Failed to encode resized image" });
      return;
    }

    self.postMessage({
      type: "done",
      jobId,
      result: {
        blob: finalBlob,
        chosenQuality,
        metTarget: finalBlob.size <= targetBytes,
      },
    });
  } catch (caught) {
    const msg =
      caught instanceof Error ? caught.message :
      typeof caught === "string" ? caught :
      "Resize failed";
    self.postMessage({ type: "error", jobId, message: msg });
  }
};
