import Busboy from "busboy";
import { Readable } from "node:stream";
import type { BackendConfig } from "../config.js";
import { badRequest, payloadTooLarge, unsupportedMediaType } from "../domain/errors.js";
import type { UploadedFile } from "../domain/types.js";

export type MultipartBody = {
  fields: Record<string, string>;
  files: UploadedFile[];
};

export async function parseMultipart(args: {
  body: Buffer;
  contentType: string | undefined;
  config: BackendConfig;
}): Promise<MultipartBody> {
  const { body, contentType, config } = args;
  if (!contentType?.toLowerCase().includes("multipart/form-data")) {
    throw unsupportedMediaType("Expected multipart/form-data");
  }

  if (body.length > config.maxTotalInputBytes) {
    throw payloadTooLarge("Request body is larger than allowed", {
      maxTotalInputBytes: config.maxTotalInputBytes,
    });
  }

  return await new Promise<MultipartBody>((resolve, reject) => {
    const fields: Record<string, string> = {};
    const files: UploadedFile[] = [];
    let settled = false;

    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      reject(error);
    };

    const busboy = Busboy({
      headers: { "content-type": contentType },
      limits: {
        files: config.maxFiles,
        fileSize: config.maxFileBytes,
        fields: 30,
        fieldSize: 128 * 1024,
      },
    });

    busboy.on("field", (name, value) => {
      fields[name] = value;
    });

    busboy.on("filesLimit", () => {
      fail(payloadTooLarge("Too many files", { maxFiles: config.maxFiles }));
    });

    busboy.on("file", (fieldName, fileStream, info) => {
      const chunks: Buffer[] = [];
      let total = 0;
      let truncated = false;

      fileStream.on("limit", () => {
        truncated = true;
        fail(payloadTooLarge("Uploaded file is larger than allowed", {
          filename: info.filename,
          maxFileBytes: config.maxFileBytes,
        }));
      });

      fileStream.on("data", (chunk: Buffer) => {
        total += chunk.length;
        if (total > config.maxFileBytes) {
          truncated = true;
          fail(payloadTooLarge("Uploaded file is larger than allowed", {
            filename: info.filename,
            maxFileBytes: config.maxFileBytes,
          }));
          return;
        }
        chunks.push(chunk);
      });

      fileStream.on("end", () => {
        if (truncated || settled) return;
        const filename = info.filename || "upload.bin";
        const buffer = Buffer.concat(chunks);
        if (buffer.length === 0) return;

        files.push({
          fieldName,
          filename,
          mimeType: info.mimeType || "application/octet-stream",
          buffer,
        });
      });
    });

    busboy.on("error", fail);

    busboy.on("close", () => {
      if (settled) return;
      settled = true;

      if (files.length === 0) {
        reject(badRequest("At least one file is required"));
        return;
      }

      resolve({ fields, files });
    });

    Readable.from(body).pipe(busboy);
  });
}
