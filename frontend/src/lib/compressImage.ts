export type CompressOptions = {
  targetSizeMB: number;
  quality: number;
  maxWidth: number;
};

export type CompressedOutput = {
  file: File;
  originalBytes: number;
  compressedBytes: number;
};

export type CompressToTargetOptions = {
  targetBytes: number;
  maxWidth: number;
  maxIterations?: number;
  minQuality?: number;
  maxQuality?: number;
};

export type CompressToTargetOutput = CompressedOutput & {
  metTarget: boolean;
  chosenQuality: number;
  targetBytes: number;
};

const COMPRESSION_DISABLED_MESSAGE =
  "Compression is disabled in the frontend. Use the backend service.";

export async function compressImage(): Promise<never> {
  throw new Error(COMPRESSION_DISABLED_MESSAGE);
}

export async function compressImageToTargetBytes(): Promise<never> {
  throw new Error(COMPRESSION_DISABLED_MESSAGE);
}
