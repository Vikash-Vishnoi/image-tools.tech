export type RasterFormat = "jpg" | "png" | "webp" | "avif";

export async function convertImageFiles(): Promise<never> {
  throw new Error("Format conversion is disabled in the frontend. Use the backend service.");
}

