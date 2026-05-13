export const IMAGE_FORMATS = ["jpg", "png", "webp", "avif"] as const;
export type ImageFormat = (typeof IMAGE_FORMATS)[number];

export const PAGE_SIZES = ["a3", "a4", "a5", "letter", "legal", "image-fit"] as const;
export type PdfPageSize = (typeof PAGE_SIZES)[number];

export const RESIZE_FITS = ["fill", "inside", "outside", "cover", "contain"] as const;
export type ResizeFit = (typeof RESIZE_FITS)[number];

export type UploadedFile = {
  fieldName: string;
  filename: string;
  mimeType: string;
  buffer: Buffer;
};

export type ConversionOutput = {
  filename: string;
  mimeType: string;
  body: Buffer;
  originalName?: string;
  originalBytes?: number;
};

export type BaseImageOperation = {
  qualityPercent?: number;
  background?: string;
};

export type FormatOperation = BaseImageOperation & {
  kind: "format";
  outputFormat: ImageFormat;
};

export type CompressOperation = BaseImageOperation & {
  kind: "compress";
  outputFormat?: ImageFormat | "source";
  targetBytes?: number;
  maxWidth?: number;
  width?: number;
  height?: number;
};

export type ResizeOperation = BaseImageOperation & {
  kind: "resize";
  width: number;
  height: number;
  fit: ResizeFit;
  outputFormat?: ImageFormat | "source";
  targetBytes?: number;
  withoutEnlargement?: boolean;
};

export type ImageToPdfOperation = {
  kind: "image-to-pdf";
  pageSize: PdfPageSize;
  marginMm: number;
  jpegQualityPercent: number;
};

export type PdfToImageOperation = {
  kind: "pdf-to-image";
  outputFormat: ImageFormat;
  qualityPercent: number;
  scale: number;
  pages?: number[];
};

export type ConversionOperation =
  | FormatOperation
  | CompressOperation
  | ResizeOperation
  | ImageToPdfOperation
  | PdfToImageOperation;

export type PackagedOutput = {
  filename: string;
  mimeType: string;
  body: Buffer;
  outputCount: number;
};
