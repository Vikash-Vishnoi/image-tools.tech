import type { BackendConfig } from "../config.js";
import { IMAGE_FORMATS, PAGE_SIZES, RESIZE_FITS } from "../domain/types.js";

export function capabilities(config: BackendConfig) {
  return {
    service: "image-tools-backend",
    operations: ["format", "compress", "resize", "image-to-pdf", "pdf-to-image"],
    imageFormats: IMAGE_FORMATS,
    pdfPageSizes: PAGE_SIZES,
    resizeFits: RESIZE_FITS,
    limits: {
      maxFiles: config.maxFiles,
      maxFileBytes: config.maxFileBytes,
      maxTotalInputBytes: config.maxTotalInputBytes,
      maxOutputBytes: config.maxOutputBytes,
      maxPixels: config.maxPixels,
    },
    response: {
      singleOutput: "binary file",
      multipleOutputs: "application/zip",
    },
  };
}
