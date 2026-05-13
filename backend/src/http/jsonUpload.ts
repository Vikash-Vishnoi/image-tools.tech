import type { BackendConfig } from "../config.js";
import { badRequest, payloadTooLarge } from "../domain/errors.js";
import type { UploadedFile } from "../domain/types.js";
import { sumBytes } from "../utils/bytes.js";

type JsonFile = {
  filename?: string;
  mimeType?: string;
  base64?: string;
};

export type JsonUploadBody = {
  operation: unknown;
  files: UploadedFile[];
};

export function parseJsonUpload(body: Buffer, config: BackendConfig): JsonUploadBody {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body.toString("utf8"));
  } catch {
    throw badRequest("JSON body is invalid");
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw badRequest("JSON body must be an object");
  }

  const record = parsed as Record<string, unknown>;
  if (!Array.isArray(record.files) || record.files.length === 0) {
    throw badRequest("files must be a non-empty array");
  }

  if (record.files.length > config.maxFiles) {
    throw payloadTooLarge("Too many files", { maxFiles: config.maxFiles });
  }

  const files = (record.files as JsonFile[]).map((file, index) => {
    if (!file || typeof file !== "object" || !file.base64) {
      throw badRequest(`files[${index}] must include base64`);
    }

    const buffer = Buffer.from(file.base64, "base64");
    if (buffer.length > config.maxFileBytes) {
      throw payloadTooLarge("Uploaded file is larger than allowed", {
        filename: file.filename,
        maxFileBytes: config.maxFileBytes,
      });
    }

    return {
      fieldName: "files",
      filename: file.filename || `upload-${index + 1}.bin`,
      mimeType: file.mimeType || "application/octet-stream",
      buffer,
    };
  });

  const total = sumBytes(files);
  if (total > config.maxTotalInputBytes) {
    throw payloadTooLarge("Total uploaded bytes are larger than allowed", {
      maxTotalInputBytes: config.maxTotalInputBytes,
    });
  }

  return {
    operation: record.operation ?? record,
    files,
  };
}
