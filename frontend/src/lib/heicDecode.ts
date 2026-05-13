export type HeicFrame = { data: Uint8ClampedArray; width: number; height: number };

const HEIC_DISABLED_MESSAGE =
  "HEIC decoding is disabled in the frontend. Use the backend service.";

export async function decodeHeicToImageDataList(file?: File, signal?: AbortSignal): Promise<HeicFrame[]> {
  void file;
  void signal;
  throw new Error(HEIC_DISABLED_MESSAGE);
}

export async function decodeHeicToPngBlob(file?: File, signal?: AbortSignal): Promise<Blob> {
  void file;
  void signal;
  throw new Error(HEIC_DISABLED_MESSAGE);
}

export async function decodeHeicToPngFile(file?: File, signal?: AbortSignal): Promise<File> {
  void file;
  void signal;
  throw new Error(HEIC_DISABLED_MESSAGE);
}

export function prewarmHeicDecode(): void {
  // No-op: HEIC decoding is handled on the backend.
}
