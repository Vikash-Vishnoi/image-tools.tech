import type { ImageFormat } from "../domain/types.js";

export function mimeForFormat(format: ImageFormat): string {
  if (format === "png") return "image/png";
  if (format === "webp") return "image/webp";
  if (format === "avif") return "image/avif";
  return "image/jpeg";
}

export function extensionForFormat(format: ImageFormat): string {
  return format === "jpg" ? "jpg" : format;
}

export function formatFromMime(mimeType: string): ImageFormat | null {
  const normalized = mimeType.toLowerCase();
  if (normalized === "image/jpeg" || normalized === "image/jpg") return "jpg";
  if (normalized === "image/png") return "png";
  if (normalized === "image/webp") return "webp";
  if (normalized === "image/avif") return "avif";
  return null;
}

export function looksLikePdf(buffer: Buffer): boolean {
  return buffer.subarray(0, 5).toString("ascii") === "%PDF-";
}

export function looksLikeImage(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;

  const signature = buffer.subarray(0, 12);
  if (signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff) return true;
  if (signature.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return true;
  if (signature.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") return true;

  const brand = buffer.subarray(4, 12).toString("ascii");
  return (
    brand.startsWith("ftypavif") ||
    brand.startsWith("ftypavis") ||
    brand.startsWith("ftypheic") ||
    brand.startsWith("ftypheix") ||
    brand.startsWith("ftyphevc") ||
    brand.startsWith("ftyphevx") ||
    brand.startsWith("ftypmif1")
  );
}
