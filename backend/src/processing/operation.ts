import { badRequest } from "../domain/errors.js";
import {
  IMAGE_FORMATS,
  PAGE_SIZES,
  RESIZE_FITS,
  type ConversionOperation,
  type ImageFormat,
  type PdfPageSize,
  type ResizeFit,
} from "../domain/types.js";
import { clamp } from "../utils/bytes.js";

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown, label: string): UnknownRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw badRequest(`${label} must be an object`);
  }
  return value as UnknownRecord;
}

function readString(record: UnknownRecord, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

function readNumber(record: UnknownRecord, keys: string[]): number | undefined {
  for (const key of keys) {
    const value = record[key];
    if (value === undefined || value === null || value === "") continue;
    const parsed = typeof value === "number" ? value : Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return undefined;
}

function readBoolean(record: UnknownRecord, keys: string[], fallback = false): boolean {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "boolean") return value;
    if (typeof value === "string") {
      const normalized = value.trim().toLowerCase();
      if (normalized === "true" || normalized === "1" || normalized === "yes") return true;
      if (normalized === "false" || normalized === "0" || normalized === "no") return false;
    }
  }
  return fallback;
}

function normalizeKind(raw: string | undefined): ConversionOperation["kind"] {
  const normalized = (raw ?? "").toLowerCase();
  if (normalized === "format" || normalized === "convert" || normalized === "image-convert") {
    return "format";
  }
  if (normalized === "compress" || normalized === "compression") return "compress";
  if (normalized === "resize" || normalized === "image-resize") return "resize";
  if (normalized === "image-to-pdf" || normalized === "images-to-pdf") return "image-to-pdf";
  if (normalized === "pdf-to-image" || normalized === "pdf-to-images") return "pdf-to-image";
  throw badRequest("Unsupported operation kind", { kind: raw });
}

function normalizeFormat(raw: unknown, label = "outputFormat"): ImageFormat {
  const value = String(raw ?? "").trim().toLowerCase();
  const normalized = value === "jpeg" ? "jpg" : value;
  if ((IMAGE_FORMATS as readonly string[]).includes(normalized)) {
    return normalized as ImageFormat;
  }
  throw badRequest(`${label} must be one of: ${IMAGE_FORMATS.join(", ")}`);
}

function normalizeOptionalFormat(raw: unknown): ImageFormat | "source" | undefined {
  if (raw === undefined || raw === null || raw === "") return undefined;
  const value = String(raw).trim().toLowerCase();
  if (value === "source" || value === "original") return "source";
  return normalizeFormat(value);
}

function normalizeQuality(record: UnknownRecord, keys: string[], fallback: number): number {
  const raw = readNumber(record, keys);
  if (raw === undefined) return fallback;

  const percent = raw <= 1 ? raw * 100 : raw;
  return Math.round(clamp(percent, 1, 100));
}

function normalizeTargetBytes(record: UnknownRecord): number | undefined {
  const bytes = readNumber(record, ["targetBytes", "maxBytes"]);
  if (bytes !== undefined) return Math.max(1, Math.round(bytes));

  const kb = readNumber(record, ["targetKb", "targetSizeKb", "targetKB"]);
  if (kb !== undefined) return Math.max(1, Math.round(kb * 1024));

  const mb = readNumber(record, ["targetMb", "targetSizeMb", "targetMB"]);
  if (mb !== undefined) return Math.max(1, Math.round(mb * 1024 * 1024));

  return undefined;
}

function normalizePositiveInt(record: UnknownRecord, keys: string[], label: string): number | undefined {
  const raw = readNumber(record, keys);
  if (raw === undefined) return undefined;
  if (!Number.isFinite(raw) || raw <= 0) {
    throw badRequest(`${label} must be a positive number`);
  }
  return Math.round(raw);
}

function normalizePageSize(raw: unknown): PdfPageSize {
  const value = String(raw ?? "a4").trim().toLowerCase();
  if ((PAGE_SIZES as readonly string[]).includes(value)) return value as PdfPageSize;
  throw badRequest(`pageSize must be one of: ${PAGE_SIZES.join(", ")}`);
}

function normalizeFit(raw: unknown): ResizeFit {
  const value = String(raw ?? "fill").trim().toLowerCase();
  if ((RESIZE_FITS as readonly string[]).includes(value)) return value as ResizeFit;
  throw badRequest(`fit must be one of: ${RESIZE_FITS.join(", ")}`);
}

function normalizePages(raw: unknown): number[] | undefined {
  if (raw === undefined || raw === null || raw === "") return undefined;

  if (Array.isArray(raw)) {
    const pages = raw
      .map((page) => Number(page))
      .filter((page) => Number.isInteger(page) && page > 0);
    return pages.length > 0 ? [...new Set(pages)] : undefined;
  }

  if (typeof raw !== "string") return undefined;

  const pages = new Set<number>();
  for (const part of raw.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    const [startRaw, endRaw] = trimmed.split("-").map((item) => Number(item.trim()));
    if (Number.isInteger(startRaw) && Number.isInteger(endRaw) && startRaw > 0 && endRaw >= startRaw) {
      for (let page = startRaw; page <= endRaw; page += 1) pages.add(page);
      continue;
    }

    if (Number.isInteger(startRaw) && startRaw > 0) pages.add(startRaw);
  }

  return pages.size > 0 ? [...pages] : undefined;
}

export function parseOperation(input: unknown): ConversionOperation {
  const record = asRecord(input, "operation");
  const kind = normalizeKind(readString(record, ["kind", "operation", "type"]));

  if (kind === "format") {
    const outputFormat = normalizeFormat(record.outputFormat ?? record.to ?? record.format);
    return {
      kind,
      outputFormat,
      qualityPercent: normalizeQuality(record, ["qualityPercent", "quality"], 100),
      background: readString(record, ["background", "backgroundColor"]),
    };
  }

  if (kind === "compress") {
    const width = normalizePositiveInt(record, ["width"], "width");
    const height = normalizePositiveInt(record, ["height"], "height");
    return {
      kind,
      outputFormat: normalizeOptionalFormat(record.outputFormat ?? record.to ?? record.format),
      targetBytes: normalizeTargetBytes(record),
      maxWidth: normalizePositiveInt(record, ["maxWidth"], "maxWidth"),
      width,
      height,
      qualityPercent: normalizeQuality(record, ["qualityPercent", "quality"], 80),
      background: readString(record, ["background", "backgroundColor"]),
    };
  }

  if (kind === "resize") {
    const width = normalizePositiveInt(record, ["width", "targetWidth"], "width");
    const height = normalizePositiveInt(record, ["height", "targetHeight"], "height");
    if (!width || !height) throw badRequest("resize requires width and height");

    return {
      kind,
      width,
      height,
      fit: normalizeFit(record.fit),
      outputFormat: normalizeOptionalFormat(record.outputFormat ?? record.to ?? record.format),
      targetBytes: normalizeTargetBytes(record),
      withoutEnlargement: readBoolean(record, ["withoutEnlargement"], false),
      qualityPercent: normalizeQuality(record, ["qualityPercent", "quality"], 100),
      background: readString(record, ["background", "backgroundColor"]),
    };
  }

  if (kind === "image-to-pdf") {
    return {
      kind,
      pageSize: normalizePageSize(record.pageSize),
      marginMm: Math.round(clamp(readNumber(record, ["marginMm", "margin"]) ?? 10, 0, 30)),
      jpegQualityPercent: normalizeQuality(record, ["jpegQualityPercent", "qualityPercent", "quality"], 100),
    };
  }

  return {
    kind,
    outputFormat: normalizeFormat(record.outputFormat ?? record.to ?? record.format ?? "jpg"),
    qualityPercent: normalizeQuality(record, ["qualityPercent", "quality"], 100),
    scale: clamp(readNumber(record, ["scale"]) ?? 2, 1, 3),
    pages: normalizePages(record.pages),
  };
}

export function parseOperationFromFields(fields: Record<string, string>): ConversionOperation {
  if (fields.operation) {
    try {
      return parseOperation(JSON.parse(fields.operation));
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw badRequest("operation must be valid JSON");
      }
      throw error;
    }
  }

  return parseOperation(fields);
}
