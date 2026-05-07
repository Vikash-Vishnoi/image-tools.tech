export type HeicFrame = { data: Uint8ClampedArray; width: number; height: number };

const HEIC_DISABLED_MESSAGE =
  "HEIC decoding is disabled in the frontend. Use the backend service.";

export async function decodeHeicToImageDataList(): Promise<HeicFrame[]> {
  throw new Error(HEIC_DISABLED_MESSAGE);
}

export async function decodeHeicToPngBlob(): Promise<Blob> {
  throw new Error(HEIC_DISABLED_MESSAGE);
}

export async function decodeHeicToPngFile(): Promise<File> {
  throw new Error(HEIC_DISABLED_MESSAGE);
}

export function prewarmHeicDecode(): void {
  // No-op: HEIC decoding is handled on the backend.
}
