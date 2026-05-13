import type { BackendConfig } from "../config.js";
import { payloadTooLarge, unsupportedMediaType } from "../domain/errors.js";
import type { UploadedFile } from "../domain/types.js";
import { looksLikeImage, looksLikePdf } from "../utils/mime.js";

export function assertImageInput(file: UploadedFile): void {
  if (looksLikeImage(file.buffer) || file.mimeType.toLowerCase().startsWith("image/")) return;
  throw unsupportedMediaType(`Unsupported image input: ${file.filename}`);
}

export function assertPdfInput(file: UploadedFile): void {
  if (looksLikePdf(file.buffer) || file.mimeType.toLowerCase() === "application/pdf") return;
  throw unsupportedMediaType(`Unsupported PDF input: ${file.filename}`);
}

export function assertOutputLimit(output: Buffer, config: BackendConfig, filename: string): void {
  if (output.length > config.maxOutputBytes) {
    throw payloadTooLarge("Processed output is larger than allowed", {
      filename,
      outputBytes: output.length,
      maxOutputBytes: config.maxOutputBytes,
    });
  }
}
