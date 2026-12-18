export type ImageToPdfPageSize = "a3" | "a4" | "a5" | "letter" | "legal" | "image-fit";

type BuildPdfRuntimeArgs = {
  files: File[];
  pageSize: ImageToPdfPageSize;
  marginMm: number;
  jpegQuality: number;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
};

import { clamp, stripExtension } from "@/lib/imageEngineUtils";

function isHeicLike(file: File): boolean {
  const name = file.name.toLowerCase();
  if (name.endsWith(".heic") || name.endsWith(".heif")) return true;

  const type = file.type.toLowerCase();
  return type === "image/heic" || type === "image/heif";
}

// Physical page sizes in millimetres (portrait).
const PAGE_SIZES_MM: Record<Exclude<ImageToPdfPageSize, "image-fit">, [number, number]> = {
  a3: [297, 420],
  a4: [210, 297],
  a5: [148, 210],
  letter: [215.9, 279.4],
  legal: [215.9, 355.6],
};

// 300 DPI is print quality; there is no benefit in embedding more pixels than that.
const PDF_TARGET_DPI = 300;
// Pages sized "to fit the image" keep the image's own size, with a sanity cap.
const IMAGE_FIT_MAX_SIDE_PX = 4500;
// 100% in the UI maps to this JPEG quality: visually lossless but far smaller than 1.0.
const PDF_JPEG_MAX_QUALITY = 0.92;

type PreparedImage = {
  bytes: Uint8Array;
  width: number;
  height: number;
};

type Decoded = {
  source: CanvasImageSource;
  width: number;
  height: number;
  close: () => void;
};

async function decodeForPdf(file: File, signal: AbortSignal): Promise<Decoded> {
  if (signal.aborted) throw new Error("PDF conversion cancelled");

  if (isHeicLike(file)) {
    // Decode HEIC straight to pixels (no PNG round trip).
    const { decodeHeicToImageDataList } = await import("@/lib/heicDecode");
    const frames = await decodeHeicToImageDataList(file);
    const frame = frames[0];
    if (!frame) throw new Error(`Could not read image: ${file.name}`);

    const bitmap = await createImageBitmap(
      new ImageData(new Uint8ClampedArray(frame.data.buffer as ArrayBuffer), frame.width, frame.height)
    );
    return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
  }

  try {
    const bitmap = await createImageBitmap(file);
    return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
  } catch {
    throw new Error(`Could not read image: ${file.name}`);
  }
}

function targetPixelSize(args: {
  width: number;
  height: number;
  pageSize: ImageToPdfPageSize;
  marginMm: number;
}): { width: number; height: number } {
  const { width, height, pageSize, marginMm } = args;

  let scale = 1;
  if (pageSize === "image-fit") {
    scale = Math.min(1, IMAGE_FIT_MAX_SIDE_PX / Math.max(width, height));
  } else {
    const [pageW, pageH] = PAGE_SIZES_MM[pageSize];
    const usableW = Math.max(1, pageW - marginMm * 2);
    const usableH = Math.max(1, pageH - marginMm * 2);

    // The image is fitted inside the usable box; work out how big it is drawn.
    const fit = Math.min(usableW / width, usableH / height);
    const drawW = width * fit;
    const drawH = height * fit;
    const neededW = (drawW / 25.4) * PDF_TARGET_DPI;
    const neededH = (drawH / 25.4) * PDF_TARGET_DPI;
    scale = Math.min(1, neededW / width, neededH / height);
  }

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

async function encodeJpeg(
  source: CanvasImageSource,
  width: number,
  height: number,
  quality: number
): Promise<Uint8Array> {
  if (typeof OffscreenCanvas === "function") {
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not prepare image canvas");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, width, height);
    const blob = await canvas.convertToBlob({ type: "image/jpeg", quality });
    return new Uint8Array(await blob.arrayBuffer());
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not prepare image canvas");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, width, height);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("Could not encode image"))),
      "image/jpeg",
      quality
    );
  });
  return new Uint8Array(await blob.arrayBuffer());
}

async function prepareImage(args: {
  file: File;
  pageSize: ImageToPdfPageSize;
  marginMm: number;
  quality: number;
  signal: AbortSignal;
}): Promise<PreparedImage> {
  const { file, pageSize, marginMm, quality, signal } = args;

  const decoded = await decodeForPdf(file, signal);
  try {
    if (decoded.width <= 0 || decoded.height <= 0) {
      throw new Error(`Invalid image dimensions: ${file.name}`);
    }

    const size = targetPixelSize({ width: decoded.width, height: decoded.height, pageSize, marginMm });
    const bytes = await encodeJpeg(decoded.source, size.width, size.height, quality);
    return { bytes, width: size.width, height: size.height };
  } finally {
    decoded.close();
  }
}

export async function buildPdfRuntime({
  files,
  pageSize,
  marginMm,
  jpegQuality,
  signal,
  onProgress,
}: BuildPdfRuntimeArgs): Promise<Blob> {
  const { jsPDF } = await import("jspdf");

  let doc: InstanceType<typeof jsPDF> | null = null;
  const safeMargin = Math.max(0, Math.min(30, marginMm));
  const quality = clamp(jpegQuality, 0.05, 1) * PDF_JPEG_MAX_QUALITY;

  const prepare = (index: number) =>
    prepareImage({ file: files[index]!, pageSize, marginMm: safeMargin, quality, signal });

  // Prepare the next image while the current one is being added to the PDF.
  let upcoming: Promise<PreparedImage> | null = files.length > 0 ? prepare(0) : null;

  for (let i = 0; i < files.length; i += 1) {
    if (signal.aborted) {
      throw new Error("PDF conversion cancelled");
    }

    const current = await upcoming!;
    upcoming = i + 1 < files.length ? prepare(i + 1) : null;
    // Avoid an unhandled rejection if we bail out before awaiting it.
    upcoming?.catch(() => {});

    const { bytes, width, height } = current;

    if (!doc) {
      if (pageSize === "image-fit") {
        doc = new jsPDF({
          orientation: width >= height ? "landscape" : "portrait",
          unit: "px",
          format: [width, height],
          compress: true,
        });
      } else {
        doc = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: pageSize,
          compress: true,
        });
      }
    }

    if (pageSize === "image-fit") {
      if (i > 0) {
        doc.addPage([width, height], width >= height ? "landscape" : "portrait");
      }

      doc.addImage(bytes, "JPEG", 0, 0, width, height, undefined, "FAST");
      onProgress(Math.round(((i + 1) / files.length) * 100));
      continue;
    }

    if (i > 0) {
      doc.addPage(pageSize, "portrait");
    }

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const usableWidth = Math.max(1, pageWidth - safeMargin * 2);
    const usableHeight = Math.max(1, pageHeight - safeMargin * 2);

    const imageRatio = width / height;
    const boxRatio = usableWidth / usableHeight;

    let drawWidth = usableWidth;
    let drawHeight = usableHeight;

    if (imageRatio > boxRatio) {
      drawHeight = drawWidth / imageRatio;
    } else {
      drawWidth = drawHeight * imageRatio;
    }

    const x = (pageWidth - drawWidth) / 2;
    const y = (pageHeight - drawHeight) / 2;

    doc.addImage(bytes, "JPEG", x, y, drawWidth, drawHeight, undefined, "FAST");
    onProgress(Math.round(((i + 1) / files.length) * 100));
  }

  if (!doc) {
    throw new Error("No files to convert");
  }

  const arrayBuffer = doc.output("arraybuffer");
  return new Blob([arrayBuffer], { type: "application/pdf" });
}

export function derivePdfOutputBaseName(files: File[]): string {
  return files[0] ? stripExtension(files[0].name) : "images";
}