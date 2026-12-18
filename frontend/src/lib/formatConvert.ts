export type RasterFormat = "jpg" | "png" | "webp" | "avif";

export type FormatConvertOutput = {
  blob: Blob;
  filename: string;
  mimeType: string;
  originalBytes: number;
  originalName: string;
};

import { clamp, stripExtension } from "@/lib/imageEngineUtils";

function formatMimeType(format: RasterFormat): string {
  switch (format) {
    case "jpg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "avif":
      return "image/avif";
  }
}

function ensureNotAborted(signal: AbortSignal): void {
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
}

function isHeicLike(file: File): boolean {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return (
    type === "image/heic" ||
    type === "image/heif" ||
    name.endsWith(".heic") ||
    name.endsWith(".heif")
  );
}

const LOSSY_QUALITY_CEILING = 0.92;

export const ENCODE_POOL_ID = "encode-worker";

export async function getEncodePool() {
  const { getWorkerPool, suggestedWorkerCount } = await import("@/lib/workerPool");
  return getWorkerPool<object, { blob: Blob }>(
    ENCODE_POOL_ID,
    () => new Worker(new URL("./encodeWorker.ts", import.meta.url)),
    suggestedWorkerCount(3)
  );
}

export async function convertImageFiles(args: {
  files: File[];
  to: RasterFormat;
  qualityPercent?: number; // 0-100
  fillJpgWhite?: boolean;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
}): Promise<FormatConvertOutput[]> {
  const {
    files,
    to,
    qualityPercent = 100,
    fillJpgWhite = true,
    signal,
    onProgress,
  } = args;

  if (!files.length) return [];

  const outMime = formatMimeType(to);
  // 100% is visually lossless at 92% for JPEG/WebP, but encodes much faster and is far smaller.
  const quality = to === "png" ? undefined : Math.min(clamp(qualityPercent / 100, 0, 1), LOSSY_QUALITY_CEILING);
  const fillWhite = to === "jpg" && fillJpgWhite;

  const pool = await getEncodePool();
  const outputs: FormatConvertOutput[] = new Array(files.length);

  let completed = 0;
  let nextIndex = 0;

  const convertOne = async (index: number) => {
    ensureNotAborted(signal);

    const file = files[index]!;
    const outName = `${stripExtension(file.name)}.${to}`;

    // HEIC/HEIF: decode with libheif (WASM, off-thread) and hand the raw pixels straight
    // to the encoder. This skips a slow PNG encode + decode round trip.
    let data: { blob: Blob };
    if (isHeicLike(file)) {
      const { decodeHeicToImageDataList } = await import("@/lib/heicDecode");
      const frames = await decodeHeicToImageDataList(file);
      ensureNotAborted(signal);

      const frame = frames[0];
      if (!frame) throw new Error(`Failed to decode HEIC image: ${file.name}`);

      data = await pool.run(
        { op: "encode", frame, mimeType: outMime, quality, fillWhite },
        { signal, transfer: [frame.data.buffer] }
      );
    } else {
      data = await pool.run(
        { op: "encode", file, mimeType: outMime, quality, fillWhite },
        { signal }
      );
    }

    outputs[index] = {
      blob: data.blob,
      filename: outName,
      mimeType: outMime,
      originalBytes: file.size,
      originalName: file.name,
    };

    completed += 1;
    onProgress(Math.round((completed / files.length) * 100));
  };

  // Run up to `pool.size` files at the same time (1 on low-memory phones).
  const lanes = Math.max(1, Math.min(pool.size, files.length));
  await Promise.all(
    Array.from({ length: lanes }, async () => {
      while (nextIndex < files.length) {
        const index = nextIndex;
        nextIndex += 1;
        await convertOne(index);
      }
    })
  );

  return outputs;
}
