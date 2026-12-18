/**
 * heicDecode.ts
 *
 * Decodes HEIC/HEIF images using libheif-js (WASM) via a persistent Web Worker.
 * Replaces heic2any with a significantly faster path:
 *   heic2any: pure-JS, main-thread, 8–20s for a 5 MB iPhone photo
 *   libheif WASM: ~1–3s, Worker-safe, browser-native
 *
 * Public API:
 *   decodeHeicToImageDataList(file) → Promise<ImageData[]>
 *   decodeHeicToPngBlob(file, signal?) → Promise<Blob>   (first frame as PNG)
 *   decodeHeicToPngFile(file, signal?) → Promise<File>   (first frame as PNG File)
 *   prewarmHeicDecode()                                  (fire-and-forget)
 */

export type HeicFrame = { data: Uint8ClampedArray; width: number; height: number };

// ─── Worker singleton ──────────────────────────────────────────────────────

let _worker: Worker | null = null;
let _requestId = 0;
const _pending = new Map<number, { resolve: (v: HeicFrame[]) => void; reject: (e: unknown) => void }>();

function getWorker(): Worker {
  if (!_worker) {
    _worker = new Worker(new URL("./heicDecodeWorker.ts", import.meta.url));

    _worker.onmessage = (
      event: MessageEvent<
        | { type: "result"; id: number; frames: HeicFrame[] }
        | { type: "error"; id: number; message: string }
      >
    ) => {
      const msg = event.data;
      const pendingItem = _pending.get(msg.id);
      if (!pendingItem) return;
      _pending.delete(msg.id);

      if (msg.type === "result") {
        pendingItem.resolve(msg.frames);
      } else {
        pendingItem.reject(new Error(msg.message));
      }
    };

    _worker.onerror = (err) => {
      for (const item of _pending.values()) {
        item.reject(new Error(err.message ?? "HEIC worker crashed"));
      }
      _pending.clear();
      _worker = null; // Reset so next call spawns a fresh worker.
    };
  }
  return _worker;
}

// ─── Fallback: decode on main thread ──────────────────────────────────────

async function decodeMainThread(file: File): Promise<HeicFrame[]> {
  const buffer = await file.arrayBuffer();
  const libheif = await import("libheif-js/wasm-bundle");
  const decoder = new libheif.default.HeifDecoder();

  const images: Array<{
    get_width(): number;
    get_height(): number;
    display(imageData: unknown, cb: (d: unknown) => void): void;
  }> = decoder.decode(new Uint8Array(buffer));

  if (!images.length) throw new Error("No images found in HEIC file");

  const frames: HeicFrame[] = [];
  for (const image of images) {
    const width = image.get_width();
    const height = image.get_height();
    const rawData = { data: new Uint8ClampedArray(width * height * 4), width, height };

    const decoded = await new Promise<HeicFrame | null>((resolve) => {
      image.display(rawData, (result) => resolve(result as HeicFrame | null));
    });

    if (decoded) frames.push({ data: decoded.data, width: decoded.width, height: decoded.height });
  }

  if (!frames.length) throw new Error("HEIC decoding produced no frames");
  return frames;
}

// ─── Worker decode ─────────────────────────────────────────────────────────

async function decodeViaWorker(file: File): Promise<HeicFrame[]> {
  const buffer = await file.arrayBuffer();
  const id = ++_requestId;
  const worker = getWorker();

  return new Promise<HeicFrame[]>((resolve, reject) => {
    _pending.set(id, { resolve, reject });
    worker.postMessage({ type: "decode", id, buffer }, [buffer]);
  });
}

// ─── Public: decode to ImageData list ─────────────────────────────────────

/**
 * Decode all frames in a HEIC/HEIF file.
 * Returns at least one ImageData-compatible frame.
 * Automatically uses a Worker when available; falls back to main thread.
 */
export async function decodeHeicToImageDataList(file: File): Promise<HeicFrame[]> {
  const workerAvailable =
    typeof Worker === "function" && typeof OffscreenCanvas === "function";

  if (workerAvailable) {
    try {
      return await decodeViaWorker(file);
    } catch {
      // Worker failed — fall through to main-thread decode.
    }
  }

  return decodeMainThread(file);
}

// ─── Helper: frame → canvas ────────────────────────────────────────────────

function frameToCanvas(frame: HeicFrame): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = frame.width;
  canvas.height = frame.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.putImageData(new ImageData(new Uint8ClampedArray(frame.data.buffer as ArrayBuffer), frame.width, frame.height), 0, 0);
  return canvas;
}

// ─── Public: decode to PNG Blob ────────────────────────────────────────────

/** Decode first frame of a HEIC file and encode as PNG Blob. */
export async function decodeHeicToPngBlob(
  file: File,
  signal?: AbortSignal
): Promise<Blob> {
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  const frames = await decodeHeicToImageDataList(file);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  const frame = frames[0];
  if (!frame) throw new Error(`Failed to decode HEIC image: ${file.name}`);

  const canvas = frameToCanvas(frame);

  return new Promise<Blob>((resolve, reject) => {
    const onAbort = () => reject(new DOMException("Aborted", "AbortError"));
    signal?.addEventListener("abort", onAbort, { once: true });

    canvas.toBlob((blob) => {
      signal?.removeEventListener("abort", onAbort);
      if (!blob) return reject(new Error("Failed to encode HEIC frame as PNG"));
      resolve(blob);
    }, "image/png");
  });
}

// ─── Public: decode to PNG File ────────────────────────────────────────────

/** Decode first frame of a HEIC file and return it as a PNG File object. */
export async function decodeHeicToPngFile(
  file: File,
  signal?: AbortSignal
): Promise<File> {
  const blob = await decodeHeicToPngBlob(file, signal);
  const baseName = file.name.replace(/\.(heic|heif)$/i, "") || "image";
  return new File([blob], `${baseName}.png`, { type: "image/png" });
}

// ─── Public: decode to JPEG File ───────────────────────────────────────────

/**
 * Decode first frame of a HEIC file to a high-quality JPEG File.
 *
 * Much faster than PNG for big photos (JPEG encodes several times quicker and the
 * result decodes faster too). Use it when the next step re-encodes lossy anyway
 * (compress / resize); keep PNG when the pixels must stay exactly as decoded.
 */
export async function decodeHeicToJpegFile(
  file: File,
  signal?: AbortSignal,
  quality = 0.95
): Promise<File> {
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  const frames = await decodeHeicToImageDataList(file);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  const frame = frames[0];
  if (!frame) throw new Error(`Failed to decode HEIC image: ${file.name}`);

  const canvas = frameToCanvas(frame);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("Failed to encode HEIC frame as JPEG"))),
      "image/jpeg",
      quality
    );
  });

  const baseName = file.name.replace(/\.(heic|heif)$/i, "") || "image";
  return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
}

// ─── Public: prewarm ───────────────────────────────────────────────────────

/** Fire-and-forget: start loading the libheif WASM so it is cached before first use. */
export function prewarmHeicDecode(): void {
  import("libheif-js/wasm-bundle").catch(() => {});
}
