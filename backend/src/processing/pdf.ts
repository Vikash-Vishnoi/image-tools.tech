import { PDFDocument, type PDFPage } from "pdf-lib";
import type { BackendConfig } from "../config.js";
import { badRequest, payloadTooLarge, unsupportedMediaType } from "../domain/errors.js";
import type {
  ConversionOutput,
  ImageFormat,
  ImageToPdfOperation,
  PdfPageSize,
  PdfToImageOperation,
  UploadedFile,
} from "../domain/types.js";
import { replaceExtension, sanitizeFilename, stripExtension } from "../utils/filenames.js";
import { extensionForFormat, looksLikeImage, looksLikePdf, mimeForFormat } from "../utils/mime.js";
import { encodeImageBuffer } from "./image.js";

type PageBox = {
  width: number;
  height: number;
};

const MM_TO_POINTS = 72 / 25.4;

const PAGE_BOXES: Record<Exclude<PdfPageSize, "image-fit">, PageBox> = {
  a3: { width: 841.89, height: 1190.55 },
  a4: { width: 595.28, height: 841.89 },
  a5: { width: 419.53, height: 595.28 },
  letter: { width: 612, height: 792 },
  legal: { width: 612, height: 1008 },
};

function assertImageInput(file: UploadedFile): void {
  if (looksLikeImage(file.buffer) || file.mimeType.toLowerCase().startsWith("image/")) return;
  throw unsupportedMediaType(`Unsupported image input: ${file.filename}`);
}

function assertPdfInput(file: UploadedFile): void {
  if (looksLikePdf(file.buffer) || file.mimeType.toLowerCase() === "application/pdf") return;
  throw unsupportedMediaType(`Unsupported PDF input: ${file.filename}`);
}

function assertOutputLimit(output: Buffer, config: BackendConfig, filename: string): void {
  if (output.length > config.maxOutputBytes) {
    throw payloadTooLarge("Processed output is larger than allowed", {
      filename,
      outputBytes: output.length,
      maxOutputBytes: config.maxOutputBytes,
    });
  }
}

function drawImageFit(page: PDFPage, image: { width: number; height: number }, box: PageBox, marginPoints: number) {
  const usableWidth = Math.max(1, box.width - marginPoints * 2);
  const usableHeight = Math.max(1, box.height - marginPoints * 2);
  const imageRatio = image.width / image.height;
  const boxRatio = usableWidth / usableHeight;

  let drawWidth = usableWidth;
  let drawHeight = usableHeight;
  if (imageRatio > boxRatio) {
    drawHeight = drawWidth / imageRatio;
  } else {
    drawWidth = drawHeight * imageRatio;
  }

  return {
    x: (page.getWidth() - drawWidth) / 2,
    y: (page.getHeight() - drawHeight) / 2,
    width: drawWidth,
    height: drawHeight,
  };
}

export async function processImagesToPdf(args: {
  files: UploadedFile[];
  operation: ImageToPdfOperation;
  config: BackendConfig;
}): Promise<ConversionOutput[]> {
  const { files, operation, config } = args;
  if (files.length === 0) throw badRequest("At least one image is required");

  const pdf = await PDFDocument.create();
  const marginPoints = operation.marginMm * MM_TO_POINTS;

  for (const file of files) {
    assertImageInput(file);

    const jpegBuffer = await encodeImageBuffer({
      input: file.buffer,
      config,
      format: "jpg",
      qualityPercent: operation.jpegQualityPercent,
      background: "#ffffff",
    });

    const image = await pdf.embedJpg(jpegBuffer);
    const imageBox = { width: image.width, height: image.height };

    const pageBox =
      operation.pageSize === "image-fit"
        ? imageBox
        : PAGE_BOXES[operation.pageSize];

    const page = pdf.addPage([pageBox.width, pageBox.height]);
    const drawBox =
      operation.pageSize === "image-fit"
        ? { x: 0, y: 0, width: pageBox.width, height: pageBox.height }
        : drawImageFit(page, imageBox, pageBox, marginPoints);

    page.drawImage(image, drawBox);
  }

  const bytes = Buffer.from(await pdf.save({ useObjectStreams: true }));
  const filename = `${sanitizeFilename(stripExtension(files[0]?.filename ?? "images"))}-combined.pdf`;
  assertOutputLimit(bytes, config, filename);

  return [
    {
      filename,
      mimeType: "application/pdf",
      body: bytes,
      originalName: files[0]?.filename,
      originalBytes: files.reduce((total, file) => total + file.buffer.length, 0),
    },
  ];
}

async function canvasToPngBuffer(canvas: unknown): Promise<Buffer> {
  const anyCanvas = canvas as {
    toBuffer?: (mimeType?: string) => Buffer;
    encode?: (format?: string) => Promise<Uint8Array> | Uint8Array;
  };

  if (typeof anyCanvas.toBuffer === "function") {
    return anyCanvas.toBuffer("image/png");
  }

  if (typeof anyCanvas.encode === "function") {
    const encoded = await anyCanvas.encode("png");
    return Buffer.from(encoded);
  }

  throw new Error("Canvas implementation cannot export PNG");
}

function selectPdfPages(totalPages: number, requested: number[] | undefined, maxPages: number): number[] {
  const pages = requested?.length
    ? requested.filter((page) => page >= 1 && page <= totalPages)
    : Array.from({ length: totalPages }, (_, index) => index + 1);

  const unique = [...new Set(pages)];
  if (unique.length === 0) throw badRequest("No valid PDF pages selected");
  if (unique.length > maxPages) {
    throw payloadTooLarge("Too many PDF pages requested", { maxPages });
  }

  return unique;
}

async function renderPageToPng(args: {
  pdfjsPage: any;
  createCanvas: (width: number, height: number) => any;
  scale: number;
  fillWhite: boolean;
}): Promise<Buffer> {
  const viewport = args.pdfjsPage.getViewport({ scale: args.scale });
  const width = Math.max(1, Math.ceil(viewport.width));
  const height = Math.max(1, Math.ceil(viewport.height));
  const canvas = args.createCanvas(width, height);
  const context = canvas.getContext("2d");

  if (args.fillWhite) {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
  }

  const renderTask = args.pdfjsPage.render({
    canvasContext: context,
    viewport,
  });

  await renderTask.promise;
  return await canvasToPngBuffer(canvas);
}

export async function processPdfToImages(args: {
  file: UploadedFile;
  operation: PdfToImageOperation;
  config: BackendConfig;
}): Promise<ConversionOutput[]> {
  const { file, operation, config } = args;
  assertPdfInput(file);

  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const canvasModule = await import("@napi-rs/canvas");
  const createCanvas = canvasModule.createCanvas as (width: number, height: number) => unknown;

  const getDocument = pdfjs.getDocument as (params: Record<string, unknown>) => any;
  const loadingTask = getDocument({
    data: new Uint8Array(file.buffer),
    disableFontFace: true,
    isEvalSupported: false,
    useSystemFonts: true,
  });

  let pdfDocument: any = null;
  try {
    pdfDocument = await loadingTask.promise;
    const pages = selectPdfPages(pdfDocument.numPages, operation.pages, config.maxFiles);
    const outputs: ConversionOutput[] = [];

    for (const pageNumber of pages) {
      const page = await pdfDocument.getPage(pageNumber);
      const pngBuffer = await renderPageToPng({
        pdfjsPage: page,
        createCanvas,
        scale: operation.scale,
        fillWhite: operation.outputFormat === "jpg",
      });

      const body =
        operation.outputFormat === "png"
          ? pngBuffer
          : await encodeImageBuffer({
              input: pngBuffer,
              config,
              format: operation.outputFormat as ImageFormat,
              qualityPercent: operation.qualityPercent,
              background: "#ffffff",
            });

      const filename = replaceExtension(
        `${stripExtension(file.filename)}-page-${String(pageNumber).padStart(2, "0")}.png`,
        extensionForFormat(operation.outputFormat)
      );
      assertOutputLimit(body, config, filename);

      outputs.push({
        filename,
        mimeType: mimeForFormat(operation.outputFormat),
        body,
        originalName: file.filename,
        originalBytes: file.buffer.length,
      });
    }

    return outputs;
  } finally {
    try {
      await loadingTask.destroy?.();
    } catch {
      // Ignore teardown failures.
    }

    try {
      await pdfDocument?.cleanup?.();
    } catch {
      // Ignore cleanup failures.
    }
  }
}
