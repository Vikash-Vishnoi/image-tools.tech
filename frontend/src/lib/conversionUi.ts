import { clamp } from "@/lib/imageEngineUtils";

// Conversion runs in the visitor's browser, so the limit only guards against
// files that would exhaust a phone's memory.
const DEFAULT_MAX_INPUT_FILE_BYTES = 50 * 1024 * 1024;
const configuredMaxInputFileBytes = Number(process.env.NEXT_PUBLIC_MAX_INPUT_FILE_BYTES);

export const MAX_INPUT_FILE_BYTES =
  Number.isFinite(configuredMaxInputFileBytes) && configuredMaxInputFileBytes > 0
    ? Math.floor(configuredMaxInputFileBytes)
    : DEFAULT_MAX_INPUT_FILE_BYTES;

export const DEFAULT_IMAGE_ACCEPT = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/heic",
  "image/heif",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".heic",
  ".heif",
] as const;

export type ImageDimensionPresetKey =
  | "passport-standard"
  | "aadhar"
  | "whatsapp-dp"
  | "instagram"
  | "instagram-story"
  | "youtube-thumbnail"
  | "facebook-post"
  | "facebook-cover"
  | "signature"
  | "photo-2x2"
  | "product-square"
  | "custom";

export type ImageDimensionPreset = {
  key: ImageDimensionPresetKey;
  title: string;
  width: number;
  height: number;
  helper: string;
};

function mmToPx(mm: number, dpi: number): number {
  return Math.round((mm * dpi) / 25.4);
}

export const IMAGE_DIMENSION_PRESETS: readonly ImageDimensionPreset[] = (() => {
  const dpi = 300;
  return [
    {
      key: "passport-standard",
      title: "Passport photo",
      width: 413,
      height: 531,
      helper: "35 x 45mm (413 x 531px @ 300dpi)",
    },
    {
      key: "aadhar",
      title: "Aadhar card photo",
      width: mmToPx(35, dpi),
      height: mmToPx(35, dpi),
      helper: "35 x 35mm (413 x 413px @ 300dpi)",
    },
    {
      key: "whatsapp-dp",
      title: "WhatsApp DP",
      width: 500,
      height: 500,
      helper: "500 x 500px",
    },
    {
      key: "instagram",
      title: "Instagram post",
      width: 1080,
      height: 1080,
      helper: "1080 x 1080px",
    },
    {
      key: "instagram-story",
      title: "Instagram story / reel",
      width: 1080,
      height: 1920,
      helper: "1080 x 1920px",
    },
    {
      key: "youtube-thumbnail",
      title: "YouTube thumbnail",
      width: 1280,
      height: 720,
      helper: "1280 x 720px",
    },
    {
      key: "facebook-post",
      title: "Facebook post",
      width: 1200,
      height: 630,
      helper: "1200 x 630px",
    },
    {
      key: "facebook-cover",
      title: "Facebook cover",
      width: 820,
      height: 312,
      helper: "820 x 312px",
    },
    {
      key: "signature",
      title: "Signature upload",
      width: 400,
      height: 150,
      helper: "400 x 150px",
    },
    {
      key: "photo-2x2",
      title: "2 x 2 inch photo",
      width: 600,
      height: 600,
      helper: "600 x 600px @ 300dpi",
    },
    {
      key: "product-square",
      title: "Product image square",
      width: 1000,
      height: 1000,
      helper: "1000 x 1000px",
    },
    {
      key: "custom",
      title: "Custom",
      width: 1000,
      height: 1000,
      helper: "Set your own size",
    },
  ] as const;
})();

export function getDisplayHeading(title: string): string {
  const normalized = title.trim();
  return normalized.length >= 20 ? normalized : `${normalized} Online Tool`;
}

export async function getImageDimensions(file: File): Promise<{ width: number; height: number } | null> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      const dims = { width: bitmap.width, height: bitmap.height };
      bitmap.close();
      if (dims.width > 0 && dims.height > 0) return dims;
    } catch {
      // Fall back to HTML image decoding.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Failed to decode image"));
    });

    const width = img.naturalWidth || 0;
    const height = img.naturalHeight || 0;
    return width > 0 && height > 0 ? { width, height } : null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function normalizeTargetSizeKb(
  value: string,
  options: { min?: number; max?: number } = {}
): number | null {
  const raw = value.trim();
  if (!raw) return null;

  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return null;

  const rounded = Math.round(parsed);
  const min = options.min ?? 20;
  if (options.max === undefined) {
    return Math.max(min, rounded);
  }

  return clamp(rounded, min, options.max);
}
