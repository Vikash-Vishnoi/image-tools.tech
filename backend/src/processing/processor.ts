import type { BackendConfig } from "../config.js";
import { badRequest, payloadTooLarge } from "../domain/errors.js";
import type { ConversionOperation, ConversionOutput, UploadedFile } from "../domain/types.js";
import { sumBytes } from "../utils/bytes.js";
import { processImageFiles } from "./image.js";
import { processImagesToPdf, processPdfToImages } from "./pdf.js";

function enforceCommonLimits(files: UploadedFile[], config: BackendConfig): void {
  if (files.length === 0) throw badRequest("At least one file is required");
  if (files.length > config.maxFiles) {
    throw payloadTooLarge("Too many files", { maxFiles: config.maxFiles });
  }

  for (const file of files) {
    if (file.buffer.length > config.maxFileBytes) {
      throw payloadTooLarge("Uploaded file is larger than allowed", {
        filename: file.filename,
        maxFileBytes: config.maxFileBytes,
      });
    }
  }

  const total = sumBytes(files);
  if (total > config.maxTotalInputBytes) {
    throw payloadTooLarge("Total uploaded bytes are larger than allowed", {
      maxTotalInputBytes: config.maxTotalInputBytes,
    });
  }
}

export async function processConversion(args: {
  files: UploadedFile[];
  operation: ConversionOperation;
  config: BackendConfig;
}): Promise<ConversionOutput[]> {
  const { files, operation, config } = args;
  enforceCommonLimits(files, config);

  if (operation.kind === "format" || operation.kind === "compress" || operation.kind === "resize") {
    return await processImageFiles({ files, operation, config });
  }

  if (operation.kind === "image-to-pdf") {
    return await processImagesToPdf({ files, operation, config });
  }

  if (files.length !== 1) {
    throw badRequest("pdf-to-image accepts exactly one PDF file");
  }

  return await processPdfToImages({ file: files[0]!, operation, config });
}
