import yazl from "yazl";
import type { BackendConfig } from "../config.js";
import { payloadTooLarge } from "../domain/errors.js";
import type { ConversionOutput, PackagedOutput } from "../domain/types.js";
import { sanitizeFilename, stripExtension } from "../utils/filenames.js";

function ensureUniqueFilename(filename: string, used: Set<string>): string {
  const safe = sanitizeFilename(filename);
  if (!used.has(safe)) {
    used.add(safe);
    return safe;
  }

  const dot = safe.lastIndexOf(".");
  const base = dot > 0 ? safe.slice(0, dot) : safe;
  const ext = dot > 0 ? safe.slice(dot) : "";

  let index = 2;
  while (used.has(`${base}-${index}${ext}`)) {
    index += 1;
  }

  const next = `${base}-${index}${ext}`;
  used.add(next);
  return next;
}

async function zipOutputs(outputs: ConversionOutput[]): Promise<Buffer> {
  return await new Promise<Buffer>((resolve, reject) => {
    const zip = new yazl.ZipFile();
    const chunks: Buffer[] = [];
    const used = new Set<string>();

    for (const output of outputs) {
      zip.addBuffer(output.body, ensureUniqueFilename(output.filename, used));
    }

    zip.outputStream.on("data", (chunk: Buffer) => chunks.push(chunk));
    zip.outputStream.on("error", reject);
    zip.outputStream.on("end", () => resolve(Buffer.concat(chunks)));
    zip.end();
  });
}

export async function packageOutputs(args: {
  outputs: ConversionOutput[];
  config: BackendConfig;
}): Promise<PackagedOutput> {
  const { outputs, config } = args;

  if (outputs.length === 1) {
    const [output] = outputs;
    if (output.body.length > config.maxOutputBytes) {
      throw payloadTooLarge("Processed output is larger than allowed", {
        filename: output.filename,
        outputBytes: output.body.length,
        maxOutputBytes: config.maxOutputBytes,
      });
    }

    return {
      filename: output.filename,
      mimeType: output.mimeType,
      body: output.body,
      outputCount: 1,
    };
  }

  const body = await zipOutputs(outputs);
  if (body.length > config.maxOutputBytes) {
    throw payloadTooLarge("ZIP output is larger than allowed", {
      outputBytes: body.length,
      maxOutputBytes: config.maxOutputBytes,
    });
  }

  const baseName = stripExtension(outputs[0]?.filename ?? "converted-files");
  return {
    filename: `${sanitizeFilename(baseName)}-converted.zip`,
    mimeType: "application/zip",
    body,
    outputCount: outputs.length,
  };
}
