import sharp, { type Sharp } from "sharp";
import type { BackendConfig } from "../config.js";
import { badRequest, payloadTooLarge, unsupportedMediaType } from "../domain/errors.js";
import type {
  CompressOperation,
  ConversionOutput,
  FormatOperation,
  ImageFormat,
  ResizeOperation,
  UploadedFile,
} from "../domain/types.js";
import { clamp } from "../utils/bytes.js";
import { replaceExtension } from "../utils/filenames.js";
import { extensionForFormat, formatFromMime, looksLikeImage, mimeForFormat } from "../utils/mime.js";

type ImageOperation = FormatOperation | CompressOperation | ResizeOperation;

type EncodeOptions = {
  format: ImageFormat;
  qualityPercent: number;
  background?: string;
};

let sharpConfigured = false;

export function configureSharp(config: BackendConfig): void {
  if (sharpConfigured) return;
  sharpConfigured = true;

  sharp.cache(false);
  sharp.concurrency(config.sharpConcurrency);
}

function metadataFormatToImageFormat(format: string | undefined): ImageFormat | null {
  if (format === "jpeg" || format === "jpg") return "jpg";
  if (format === "png") return "png";
  if (format === "webp") return "webp";
  if (format === "avif") return "avif";
  return null;
}

async function detectSourceFormat(file: UploadedFile, config: BackendConfig): Promise<ImageFormat> {
  const fromMime = formatFromMime(file.mimeType);
  if (fromMime) return fromMime;

  const metadata = await sharp(file.buffer, { limitInputPixels: config.maxPixels }).metadata();
  return metadataFormatToImageFormat(metadata.format) ?? "jpg";
}

function buildBasePipeline(file: UploadedFile, config: BackendConfig): Sharp {
  return sharp(file.buffer, {
    animated: false,
    failOn: "warning",
    limitInputPixels: config.maxPixels,
  }).rotate();
}

function applyOperationTransforms(pipeline: Sharp, operation: ImageOperation): Sharp {
  if (operation.kind === "resize") {
    return pipeline.resize({
      width: operation.width,
      height: operation.height,
      fit: operation.fit,
      background: operation.background ?? "#ffffff",
      withoutEnlargement: operation.withoutEnlargement ?? false,
    });
  }

  if (operation.kind === "compress") {
    if (operation.width && operation.height) {
      return pipeline.resize({
        width: operation.width,
        height: operation.height,
        fit: "fill",
        background: operation.background ?? "#ffffff",
      });
    }

    if (operation.maxWidth) {
      return pipeline.resize({
        width: operation.maxWidth,
        fit: "inside",
        withoutEnlargement: true,
      });
    }
  }

  return pipeline;
}

function resolveOutputFormat(operation: ImageOperation, sourceFormat: ImageFormat): ImageFormat {
  if (operation.kind === "format") return operation.outputFormat;

  if (operation.targetBytes && !operation.outputFormat) {
    return "jpg";
  }

  if (!operation.outputFormat || operation.outputFormat === "source") {
    return sourceFormat;
  }

  return operation.outputFormat;
}

function targetBytesFor(operation: ImageOperation): number | undefined {
  return operation.kind === "compress" || operation.kind === "resize"
    ? operation.targetBytes
    : undefined;
}

export async function encodeSharp(pipeline: Sharp, options: EncodeOptions): Promise<Buffer> {
  const quality = Math.round(clamp(options.qualityPercent, 1, 100));
  const background = options.background ?? "#ffffff";

  if (options.format === "jpg") {
    return await pipeline
      .flatten({ background })
      .jpeg({
        quality,
        mozjpeg: true,
      })
      .toBuffer();
  }

  if (options.format === "png") {
    return await pipeline
      .png({
        compressionLevel: 9,
        adaptiveFiltering: true,
        palette: quality < 100,
        quality,
      })
      .toBuffer();
  }

  if (options.format === "webp") {
    return await pipeline
      .webp({
        quality,
        effort: 5,
      })
      .toBuffer();
  }

  return await pipeline
    .avif({
      quality,
      effort: 5,
    })
    .toBuffer();
}

export async function encodeImageBuffer(args: {
  input: Buffer;
  config: BackendConfig;
  format: ImageFormat;
  qualityPercent: number;
  background?: string;
}): Promise<Buffer> {
  const pipeline = sharp(args.input, {
    animated: false,
    limitInputPixels: args.config.maxPixels,
  }).rotate();

  return await encodeSharp(pipeline, {
    format: args.format,
    qualityPercent: args.qualityPercent,
    background: args.background,
  });
}

async function encodeToTargetBytes(args: {
  pipeline: Sharp;
  format: ImageFormat;
  targetBytes: number;
  maxQualityPercent: number;
  background?: string;
}): Promise<Buffer> {
  const { pipeline, format, targetBytes, background } = args;
  const maxQuality = clamp(args.maxQualityPercent, 5, 100);
  let low = 5;
  let high = maxQuality;

  let bestUnder: Buffer | null = null;
  let smallest: Buffer | null = null;

  for (let i = 0; i < 8; i += 1) {
    const qualityPercent = Math.round((low + high) / 2);
    const encoded = await encodeSharp(pipeline.clone(), {
      format,
      qualityPercent,
      background,
    });

    if (!smallest || encoded.length < smallest.length) {
      smallest = encoded;
    }

    if (encoded.length <= targetBytes) {
      bestUnder = encoded;
      low = qualityPercent + 1;
    } else {
      high = qualityPercent - 1;
    }
  }

  return bestUnder ?? smallest ?? Buffer.alloc(0);
}

function assertImageInput(file: UploadedFile): void {
  if (looksLikeImage(file.buffer) || file.mimeType.toLowerCase().startsWith("image/")) return;
  throw unsupportedMediaType(`Unsupported image input: ${file.filename}`);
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

export async function processImageFiles(args: {
  files: UploadedFile[];
  operation: ImageOperation;
  config: BackendConfig;
}): Promise<ConversionOutput[]> {
  const { files, operation, config } = args;
  if (files.length === 0) throw badRequest("At least one image is required");

  configureSharp(config);

  const outputs: ConversionOutput[] = [];
  for (const file of files) {
    assertImageInput(file);

    const sourceFormat = await detectSourceFormat(file, config);
    const outputFormat = resolveOutputFormat(operation, sourceFormat);
    const targetBytes = targetBytesFor(operation);
    const mimeType = mimeForFormat(outputFormat);
    const filename = replaceExtension(file.filename, extensionForFormat(outputFormat));
    const basePipeline = applyOperationTransforms(buildBasePipeline(file, config), operation);

    const body = targetBytes
      ? await encodeToTargetBytes({
          pipeline: basePipeline,
          format: outputFormat,
          targetBytes,
          maxQualityPercent: operation.qualityPercent ?? 100,
          background: operation.background,
        })
      : await encodeSharp(basePipeline, {
          format: outputFormat,
          qualityPercent: operation.qualityPercent ?? 100,
          background: operation.background,
        });

    if (body.length === 0) {
      throw badRequest(`Could not encode image: ${file.filename}`);
    }

    assertOutputLimit(body, config, filename);
    outputs.push({
      filename,
      mimeType,
      body,
      originalName: file.filename,
      originalBytes: file.buffer.length,
    });
  }

  return outputs;
}
