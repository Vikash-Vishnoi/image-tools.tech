import type { ConversionOutput } from "@/hooks/useConversion";
import type { RasterFormat } from "@/lib/formatConvert";
import { clamp, stripExtension } from "@/lib/imageEngineUtils";

/**
 * Browser-side conversion entry point shared by every tool page.
 *
 * Everything here runs on the visitor's device (Web Workers, canvas, WASM).
 * Files are never uploaded anywhere.
 */

export type LocalOperation =
  | {
      kind: "format";
      outputFormat: RasterFormat;
      qualityPercent?: number;
      background?: string;
    }
  | {
      kind: "compress";
      qualityPercent: number;
      targetKb?: number;
      outputFormat?: string;
      width?: number;
      height?: number;
    }
  | {
      kind: "resize";
      width: number;
      height: number;
      fit?: string;
      targetKb?: number;
      outputFormat?: string;
    }
  | {
      kind: "image-to-pdf";
      pageSize: "a3" | "a4" | "a5" | "letter" | "legal" | "image-fit";
      marginMm: number;
      jpegQualityPercent: number;
    }
  | {
      kind: "pdf-to-image";
      outputFormat: RasterFormat;
      qualityPercent: number;
      scale: number;
    };

type LocalConversionArgs = {
  files: File[];
  operation: LocalOperation;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
};

function throwIfAborted(signal: AbortSignal): void {
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
}

function isHeicLike(file: File): boolean {
  const name = file.name.toLowerCase();
  if (name.endsWith(".heic") || name.endsWith(".heif")) return true;

  const type = file.type.toLowerCase();
  return type === "image/heic" || type === "image/heif";
}

async function normalizeInput(file: File, signal: AbortSignal): Promise<File> {
  if (!isHeicLike(file)) return file;

  const { decodeHeicToJpegFile } = await import("@/lib/heicDecode");
  return await decodeHeicToJpegFile(file, signal);
}

function toOutput(file: File, original: File): ConversionOutput {
  return {
    blob: file,
    filename: file.name,
    mimeType: file.type || "application/octet-stream",
    originalBytes: original.size,
    originalName: original.name,
  };
}

async function runFormat(
  args: LocalConversionArgs,
  operation: Extract<LocalOperation, { kind: "format" }>
): Promise<ConversionOutput[]> {
  const { convertImageFiles } = await import("@/lib/formatConvert");
  const results = await convertImageFiles({
    files: args.files,
    to: operation.outputFormat,
    qualityPercent: operation.qualityPercent ?? 100,
    fillJpgWhite: operation.background !== undefined,
    signal: args.signal,
    onProgress: args.onProgress,
  });

  return results.map((result) => ({
    blob: result.blob,
    filename: result.filename,
    mimeType: result.mimeType,
    originalBytes: result.originalBytes,
    originalName: result.originalName,
  }));
}

async function runCompress(
  args: LocalConversionArgs,
  operation: Extract<LocalOperation, { kind: "compress" }>
): Promise<ConversionOutput[]> {
  const { files, signal, onProgress } = args;
  const { compressImage, compressImageToTargetBytes } = await import("@/lib/compressImage");

  const maxWidth = clamp(
    Math.max(Math.round(operation.width ?? 0), Math.round(operation.height ?? 0)) || 30000,
    320,
    30000
  );
  const quality = clamp(operation.qualityPercent / 100, 0.05, 1);
  const total = Math.max(1, files.length);
  const outputs: ConversionOutput[] = [];

  for (let index = 0; index < files.length; index += 1) {
    throwIfAborted(signal);

    const original = files[index]!;
    const source = await normalizeInput(original, signal);
    const reportProgress = (percent: number) => {
      onProgress(Math.round(((index + percent / 100) / total) * 100));
    };

    if (operation.targetKb !== undefined) {
      const result = await compressImageToTargetBytes({
        file: source,
        options: {
          targetBytes: Math.round(operation.targetKb * 1024),
          maxWidth,
          maxIterations: 8,
        },
        signal,
        onProgress: reportProgress,
      });
      outputs.push(toOutput(result.file, original));
      continue;
    }

    const originalMb = source.size / (1024 * 1024);
    const normalized = (operation.qualityPercent - 20) / 75;
    const targetSizeMB = clamp(originalMb * (0.2 + normalized * 0.75), 0.05, 50);

    const result = await compressImage({
      file: source,
      options: { targetSizeMB, quality, maxWidth },
      signal,
      onProgress: reportProgress,
    });
    outputs.push(toOutput(result.file, original));
  }

  onProgress(100);
  return outputs;
}

async function runResize(
  args: LocalConversionArgs,
  operation: Extract<LocalOperation, { kind: "resize" }>
): Promise<ConversionOutput[]> {
  const { runResizeConversion } = await import("@/lib/resizeImageRuntime");
  const targetKb = operation.targetKb ?? null;

  return await runResizeConversion({
    files: args.files,
    width: operation.width,
    height: operation.height,
    useTargetSize: targetKb !== null,
    targetKb,
    signal: args.signal,
    onProgress: args.onProgress,
  });
}

async function runImageToPdf(
  args: LocalConversionArgs,
  operation: Extract<LocalOperation, { kind: "image-to-pdf" }>
): Promise<ConversionOutput[]> {
  const { buildPdfRuntime, derivePdfOutputBaseName } = await import("@/lib/imageToPdfRuntime");

  const blob = await buildPdfRuntime({
    files: args.files,
    pageSize: operation.pageSize,
    marginMm: operation.marginMm,
    jpegQuality: clamp(operation.jpegQualityPercent, 60, 100) / 100,
    signal: args.signal,
    onProgress: args.onProgress,
  });

  args.onProgress(100);
  return [
    {
      blob,
      filename: `${derivePdfOutputBaseName(args.files)}.pdf`,
      mimeType: "application/pdf",
      originalBytes: args.files.reduce((sum, file) => sum + file.size, 0),
      originalName: args.files[0]?.name,
      outputCount: 1,
    },
  ];
}

async function runPdfToImage(
  args: LocalConversionArgs,
  operation: Extract<LocalOperation, { kind: "pdf-to-image" }>
): Promise<ConversionOutput[]> {
  const { signal, onProgress } = args;
  const pdfFile = args.files[0];
  if (!pdfFile) return [];

  const { convertPdfToImagesRuntime } = await import("@/lib/pdfToImageRuntime");

  // Browsers cannot encode AVIF from a canvas, so render pages as PNG first and
  // run them through the AVIF encoder afterwards.
  const needsAvifEncode = operation.outputFormat === "avif";
  const renderShare = needsAvifEncode ? 60 : 100;

  let pages: Array<{ blob: Blob; filename: string; mimeType: string }> =
    await convertPdfToImagesRuntime({
      file: pdfFile,
      format: needsAvifEncode ? "png" : operation.outputFormat,
      qualityPercent: operation.qualityPercent,
      scale: operation.scale,
      signal,
      onProgress: (percent) => onProgress(Math.round((percent / 100) * renderShare)),
    });

  if (needsAvifEncode) {
    const { convertImageFiles } = await import("@/lib/formatConvert");
    const encoded = await convertImageFiles({
      files: pages.map((page) => new File([page.blob], page.filename, { type: page.mimeType })),
      to: "avif",
      qualityPercent: operation.qualityPercent,
      fillJpgWhite: false,
      signal,
      onProgress: (percent) => onProgress(renderShare + Math.round((percent / 100) * (100 - renderShare))),
    });
    pages = encoded.map((item) => ({
      blob: item.blob,
      filename: item.filename,
      mimeType: item.mimeType,
    }));
  }

  throwIfAborted(signal);

  const originalBytes = pdfFile.size;
  const first = pages[0];
  if (!first) throw new Error("No pages could be rendered from this PDF");

  if (pages.length === 1) {
    return [
      {
        blob: first.blob,
        filename: first.filename,
        mimeType: first.mimeType,
        originalBytes,
        originalName: pdfFile.name,
        outputCount: 1,
      },
    ];
  }

  const { createZipBlob } = await import("@/lib/zip");
  const zip = await createZipBlob(pages.map((page) => ({ name: page.filename, blob: page.blob })));

  onProgress(100);
  return [
    {
      blob: zip,
      filename: `${stripExtension(pdfFile.name)}-pages.zip`,
      mimeType: "application/zip",
      originalBytes,
      originalName: pdfFile.name,
      outputCount: pages.length,
    },
  ];
}

export async function runLocalConversion(args: LocalConversionArgs): Promise<ConversionOutput[]> {
  if (args.files.length === 0) return [];
  throwIfAborted(args.signal);

  args.onProgress(2);
  const { operation } = args;

  switch (operation.kind) {
    case "format":
      return await runFormat(args, operation);
    case "compress":
      return await runCompress(args, operation);
    case "resize":
      return await runResize(args, operation);
    case "image-to-pdf":
      return await runImageToPdf(args, operation);
    case "pdf-to-image":
      return await runPdfToImage(args, operation);
  }
}
