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
  const quality = to === "png" ? undefined : clamp(qualityPercent / 100, 0, 1);
  const fillWhite = to === "jpg" && fillJpgWhite;

  const { getWorkerPool } = await import("@/lib/workerPool");
  const pool = getWorkerPool<object, { blob: Blob }>(
    "encode-worker",
    () => new Worker(new URL("./encodeWorker.ts", import.meta.url))
  );

  const outputs: FormatConvertOutput[] = [];

  for (let index = 0; index < files.length; index++) {
    ensureNotAborted(signal);

    const file = files[index]!;
    const base = stripExtension(file.name);
    const outName = `${base}.${to}`;

    // HEIC/HEIF: decode to PNG blob first (libheif WASM, already off-thread via heicDecode worker),
    // then hand the PNG file to the encode worker for the final format encode.
    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();
    const isHeic =
      type === "image/heic" || type === "image/heif" ||
      name.endsWith(".heic") || name.endsWith(".heif");

    let sourceFile: File = file;

    if (isHeic) {
      const { decodeHeicToPngFile } = await import("@/lib/heicDecode");
      sourceFile = await decodeHeicToPngFile(file, signal);
    }

    const data = await pool.run(
      { op: "encode", file: sourceFile, mimeType: outMime, quality, fillWhite },
      { signal }
    );

    outputs.push({
      blob: data.blob,
      filename: outName,
      mimeType: outMime,
      originalBytes: file.size,
      originalName: file.name,
    });

    onProgress(Math.round(((index + 1) / files.length) * 100));
  }

  return outputs;
}

