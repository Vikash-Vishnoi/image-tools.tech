import type { ConversionOutput } from "@/hooks/useConversion";

export type BackendOperation = Record<string, unknown> & {
  kind: string;
};

type BackendConversionArgs = {
  files: File[];
  operation: BackendOperation;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
};

function getBackendBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_BACKEND_API_URL?.trim();
  return configured ? configured.replace(/\/+$/, "") : "";
}

function getConvertUrl(): string {
  const baseUrl = getBackendBaseUrl();
  return baseUrl ? `${baseUrl}/v1/convert` : "/api/convert";
}

function parseContentDispositionFilename(header: string | null): string | null {
  if (!header) return null;

  const utf8Match = header.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim().replace(/^"|"$/g, ""));
    } catch {
      return utf8Match[1].trim().replace(/^"|"$/g, "");
    }
  }

  const plainMatch = header.match(/filename="?([^";]+)"?/i);
  return plainMatch?.[1]?.trim() ?? null;
}

function fallbackFilename(operation: BackendOperation, mimeType: string): string {
  if (mimeType === "application/zip") return "converted-files.zip";
  if (operation.kind === "image-to-pdf") return "images-combined.pdf";
  if (operation.kind === "pdf-to-image") return "pdf-pages.zip";
  return "converted-file";
}

async function parseErrorMessage(blob: Blob): Promise<string> {
  try {
    const text = await blob.text();
    const json = JSON.parse(text) as { error?: { message?: string } };
    return json.error?.message || text || "Conversion failed";
  } catch {
    return "Conversion failed";
  }
}

export async function runBackendConversion({
  files,
  operation,
  signal,
  onProgress,
}: BackendConversionArgs): Promise<ConversionOutput[]> {
  if (files.length === 0) return [];

  const form = new FormData();
  form.append("operation", JSON.stringify(operation));
  for (const file of files) {
    form.append("files", file, file.name);
  }

  onProgress(5);

  return await new Promise<ConversionOutput[]>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", getConvertUrl(), true);
    xhr.responseType = "blob";

    const abort = () => {
      xhr.abort();
      reject(new DOMException("Aborted", "AbortError"));
    };

    if (signal.aborted) {
      abort();
      return;
    }

    signal.addEventListener("abort", abort, { once: true });

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) {
        onProgress(20);
        return;
      }
      onProgress(Math.round(5 + (event.loaded / event.total) * 45));
    };

    xhr.onprogress = (event) => {
      if (!event.lengthComputable) {
        onProgress(75);
        return;
      }
      onProgress(Math.round(55 + (event.loaded / event.total) * 40));
    };

    xhr.onerror = () => {
      signal.removeEventListener("abort", abort);
      reject(new Error("Could not reach the conversion backend"));
    };

    xhr.onload = async () => {
      signal.removeEventListener("abort", abort);

      const responseBlob = xhr.response instanceof Blob ? xhr.response : new Blob([]);
      if (xhr.status < 200 || xhr.status >= 300) {
        reject(new Error(await parseErrorMessage(responseBlob)));
        return;
      }

      const mimeType = (xhr.getResponseHeader("content-type") || responseBlob.type || "application/octet-stream")
        .split(";")[0]
        .trim();
      const filename =
        parseContentDispositionFilename(xhr.getResponseHeader("content-disposition")) ??
        fallbackFilename(operation, mimeType);
      const outputCount = Number(xhr.getResponseHeader("x-image-tools-output-count") ?? "1");
      const originalBytes = files.reduce((total, file) => total + file.size, 0);

      onProgress(100);
      resolve([
        {
          blob: responseBlob,
          filename,
          mimeType,
          originalBytes,
          originalName: files[0]?.name,
          outputCount: Number.isFinite(outputCount) ? outputCount : 1,
        },
      ]);
    };

    xhr.send(form);
  });
}
