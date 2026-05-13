const FALLBACK_NAME = "image";

export function stripExtension(filename: string): string {
  const trimmed = (filename || FALLBACK_NAME).trim();
  const dot = trimmed.lastIndexOf(".");
  if (dot <= 0) return trimmed;
  return trimmed.slice(0, dot);
}

export function sanitizeFilename(filename: string): string {
  const cleaned = (filename || FALLBACK_NAME)
    .normalize("NFKD")
    .replace(/[^\w.\- ]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\.+/, "")
    .slice(0, 160);

  return cleaned || FALLBACK_NAME;
}

export function replaceExtension(filename: string, ext: string): string {
  const safeExt = ext.replace(/^\./, "");
  return `${sanitizeFilename(stripExtension(filename))}.${safeExt}`;
}

export function contentDisposition(filename: string): string {
  const safe = sanitizeFilename(filename).replace(/"/g, "");
  return `attachment; filename="${safe}"`;
}
