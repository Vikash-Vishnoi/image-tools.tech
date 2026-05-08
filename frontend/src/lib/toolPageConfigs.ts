import type { FormatConvertClientProps } from "@/components/FormatConvertClient";
import type { ImageToPdfClientProps } from "@/app/image-to-pdf/ImageToPdfClient";
import type { CompressImageClientProps } from "@/app/compress-image/CompressImageClient";
import type { ResizeImageClientProps } from "@/app/resize-image/ResizeImageClient";
import type { RasterFormat } from "@/lib/formatConvert";

export type FormatToolPageConfig = {
  from: RasterFormat | "heic";
  to: RasterFormat;
  title: FormatConvertClientProps["title"];
  description?: string;
  inputLabel?: string;
  allowOutputSourceFormat?: boolean;
};

export type PdfToolPageConfig = Partial<ImageToPdfClientProps>;
export type CompressToolPageConfig = Partial<CompressImageClientProps>;
export type ResizeToolPageConfig = Partial<ResizeImageClientProps>;

export const FORMAT_TOOL_PAGE_CONFIGS = {
  "avif-to-jpg": {
    from: "avif",
    to: "jpg",
    title: "AVIF to JPG Converter",
  },
  "avif-to-png": {
    from: "avif",
    to: "png",
    title: "AVIF to PNG Converter",
  },
  "avif-to-webp": {
    from: "avif",
    to: "webp",
    title: "AVIF to WebP Converter",
  },
  "jpg-to-avif": {
    from: "jpg",
    to: "avif",
    title: "JPG to AVIF Converter",
  },
  "jpg-to-png": {
    from: "jpg",
    to: "png",
    title: "JPG to PNG Converter",
  },
  "jpg-to-webp": {
    from: "jpg",
    to: "webp",
    title: "JPG to WebP Converter",
  },
  "png-to-avif": {
    from: "png",
    to: "avif",
    title: "PNG to AVIF Converter",
  },
  "png-to-jpg": {
    from: "png",
    to: "jpg",
    title: "PNG to JPG Converter",
  },
  "png-to-webp": {
    from: "png",
    to: "webp",
    title: "PNG to WebP Converter",
  },
  "webp-to-avif": {
    from: "webp",
    to: "avif",
    title: "WebP to AVIF Converter",
  },
  "webp-to-jpg": {
    from: "webp",
    to: "jpg",
    title: "WebP to JPG Converter",
  },
  "webp-to-png": {
    from: "webp",
    to: "png",
    title: "WebP to PNG Converter",
  },
  "heic-to-jpg": {
    from: "heic",
    to: "jpg",
    title: "HEIC to JPG Converter",
    description:
      "Convert iPhone HEIC photos to JPG once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload HEIC/HEIF images",
  },
  "heic-to-png": {
    from: "heic",
    to: "png",
    title: "HEIC to PNG Converter",
    description:
      "Convert iPhone HEIC photos to PNG once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload HEIC/HEIF images",
  },
  "heic-to-webp": {
    from: "heic",
    to: "webp",
    title: "HEIC to WebP Converter",
    description:
      "Convert iPhone HEIC photos to WebP once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload HEIC/HEIF images",
  },
  "heic-to-avif": {
    from: "heic",
    to: "avif",
    title: "HEIC to AVIF Converter",
    description:
      "Convert iPhone HEIC photos to AVIF once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload HEIC/HEIF images",
  },
  "image-converter": {
    from: "jpg",
    to: "png",
    title: "Universal Image Converter",
    description:
      "Upload JPG, JPEG, PNG, WebP, AVIF, or HEIC/HEIF and convert to your chosen output extension.",
    inputLabel: "Upload image files",
    allowOutputSourceFormat: true,
  },
} as const satisfies Record<string, FormatToolPageConfig>;

export const PDF_TOOL_PAGE_CONFIGS = {
  "image-to-pdf": {},
  "avif-to-pdf": {
    title: "AVIF to PDF Converter",
    description: "Convert AVIF images into one PDF once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText:
      "You can select multiple AVIF images. Max file size 100 MB each (up to 30 images).",
  },
  "heic-to-pdf": {
    title: "HEIC to PDF Converter",
    description:
      "Convert iPhone HEIC photos into one PDF once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload images",
    uploadHelperText:
      "You can select multiple HEIC/HEIF images. Max file size 100 MB each (up to 30 images).",
  },
  "jpg-to-pdf": {
    title: "JPG to PDF Converter",
    description: "Convert JPG and JPEG images into one PDF once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText:
      "You can select multiple JPG/JPEG images. Max file size 100 MB each (up to 30 images).",
  },
  "png-to-pdf": {
    title: "PNG to PDF Converter",
    description: "Convert PNG images into one PDF once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText:
      "You can select multiple PNG images. Max file size 100 MB each (up to 30 images).",
  },
  "webp-to-pdf": {
    title: "WebP to PDF Converter",
    description: "Convert WebP images into one PDF once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText:
      "You can select multiple WebP images. Max file size 100 MB each (up to 30 images).",
  },
} as const satisfies Record<string, PdfToolPageConfig>;

export const COMPRESS_TOOL_PAGE_CONFIGS = {
  "compress-image": {},
  "compress-jpg": {
    title: "Compress JPG Image",
    description: "Compress JPG photos once backend processing is connected. Fast and mobile-friendly.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload one JPG/JPEG image (up to 100 MB).",
  },
  "compress-png": {
    title: "Compress PNG Image",
    description: "Compress PNG images once backend processing is connected while keeping visual quality.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload one PNG image (up to 100 MB).",
  },
  "compress-webp": {
    title: "Compress WebP Image",
    description: "Compress WebP images once backend processing is connected for smaller file size.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload one WebP image (up to 100 MB).",
  },
  "compress-avif": {
    title: "Compress AVIF Image",
    description: "Compress AVIF images once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload one AVIF image (up to 100 MB).",
  },
  "compress-heic": {
    title: "Compress HEIC Image",
    description:
      "Compress iPhone HEIC photos once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload one HEIC/HEIF image (up to 100 MB).",
  },
} as const satisfies Record<string, CompressToolPageConfig>;

export const RESIZE_TOOL_PAGE_CONFIGS = {
  "resize-image": {},
  "resize-image-to-200kb": {
    fixedTargetKb: 200,
    hideTargetSizeBox: true,
    defaultPresetKey: "passport-standard",
  },
  "resize-jpg": {
    title: "Resize JPG Image",
    description: "Resize JPG photos by pixels or presets once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload JPG/JPEG images (max 100 MB each).",
  },
  "resize-png": {
    title: "Resize PNG Image",
    description: "Resize PNG images by pixels or presets once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload PNG images (max 100 MB each).",
  },
  "resize-webp": {
    title: "Resize WebP Image",
    description: "Resize WebP images by pixels or presets once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload WebP images (max 100 MB each).",
  },
  "resize-avif": {
    title: "Resize AVIF Image",
    description: "Resize AVIF images by pixels or presets once backend processing is connected.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload AVIF images (max 100 MB each).",
  },
  "resize-heic": {
    title: "Resize HEIC Image",
    description:
      "Resize iPhone HEIC photos by pixels or presets once backend processing is connected. Also works with .heif files.",
    inputLabel: "Upload images",
    uploadHelperText: "Upload HEIC/HEIF images (max 100 MB each).",
  },
  "resize-passport-photo": {
    title: "Resize Passport Photo 35x45mm (413x531 px)",
    description: "Resize photo to passport size 35x45mm (413x531 px at 300 DPI) once backend processing is connected.",
    defaultPresetKey: "passport-standard",
  },
  "resize-aadhar-photo": {
    title: "Resize Aadhaar Card Photo 35x35mm (413x413 px)",
    description: "Resize photo to Aadhaar size 35x35mm (413x413 px at 300 DPI) once backend processing is connected.",
    defaultPresetKey: "aadhar",
  },
  "resize-whatsapp-dp": {
    title: "Resize WhatsApp DP 500x500 px",
    description: "Resize image to WhatsApp DP size 500x500 px once backend processing is connected.",
    defaultPresetKey: "whatsapp-dp",
  },
  "resize-instagram-post": {
    title: "Resize Instagram Post 1080x1080 px",
    description: "Resize image to Instagram post size 1080x1080 px once backend processing is connected.",
    defaultPresetKey: "instagram",
  },
  "resize-instagram-story": {
    title: "Resize Instagram Story / Reel 1080x1920 px",
    description: "Resize image to Instagram story and reel size 1080x1920 px once backend processing is connected.",
    defaultPresetKey: "instagram-story",
  },
  "resize-youtube-thumbnail": {
    title: "Resize YouTube Thumbnail 1280x720 px",
    description: "Resize image to YouTube thumbnail size 1280x720 px once backend processing is connected.",
    defaultPresetKey: "youtube-thumbnail",
  },
  "resize-facebook-post": {
    title: "Resize Facebook Post 1200x630 px",
    description: "Resize image to Facebook post size 1200x630 px once backend processing is connected.",
    defaultPresetKey: "facebook-post",
  },
  "resize-facebook-cover": {
    title: "Resize Facebook Cover 820x312 px",
    description: "Resize image to Facebook cover size 820x312 px once backend processing is connected.",
    defaultPresetKey: "facebook-cover",
  },
  "resize-signature-upload": {
    title: "Resize Signature Upload 400x150 px",
    description: "Resize image to signature upload size 400x150 px once backend processing is connected.",
    defaultPresetKey: "signature",
  },
  "resize-2x2-photo": {
    title: "Resize 2x2 Inch Photo 600x600 px",
    description: "Resize image to 2x2 inch photo size 600x600 px at 300 DPI once backend processing is connected.",
    defaultPresetKey: "photo-2x2",
  },
  "resize-product-square": {
    title: "Resize Product Image Square 1000x1000 px",
    description: "Resize image to product square size 1000x1000 px once backend processing is connected.",
    defaultPresetKey: "product-square",
  },
} as const satisfies Record<string, ResizeToolPageConfig>;

export type FormatToolPageSlug = keyof typeof FORMAT_TOOL_PAGE_CONFIGS;
export type PdfToolPageSlug = keyof typeof PDF_TOOL_PAGE_CONFIGS;
export type CompressToolPageSlug = keyof typeof COMPRESS_TOOL_PAGE_CONFIGS;
export type ResizeToolPageSlug = keyof typeof RESIZE_TOOL_PAGE_CONFIGS;
