export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function stripExtension(fileName: string): string {
  const trimmed = fileName.trim();
  const lastDot = trimmed.lastIndexOf(".");
  if (lastDot <= 0) return trimmed;
  return trimmed.slice(0, lastDot);
}

export function extFromMime(mime: string): string {
  if (mime === "image/jpeg") return "jpg";
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  if (mime === "image/avif") return "avif";
  return "bin";
}

export function replaceExt(filename: string, ext: string): string {
  const trimmed = filename.trim() || `image.${ext}`;
  const dot = trimmed.lastIndexOf(".");
  if (dot > 0) return trimmed.slice(0, dot + 1) + ext;
  return `${trimmed}.${ext}`;
}
