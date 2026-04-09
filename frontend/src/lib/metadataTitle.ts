import type { Metadata } from "next";

function extractMetadataTitle(metadata: Metadata): string | undefined {
  const { title } = metadata;
  if (!title) {
    return undefined;
  }

  if (typeof title === "string") {
    return title;
  }

  if ("absolute" in title && typeof title.absolute === "string") {
    return title.absolute;
  }

  if ("default" in title && typeof title.default === "string") {
    return title.default;
  }

  return undefined;
}

export function getH1FromMetadataTitle(metadata: Metadata, fallback: string): string {
  const metadataTitle = extractMetadataTitle(metadata) ?? fallback;
  const normalized = metadataTitle.split("—")[0]?.split("|")[0]?.trim();

  if (!normalized) {
    return fallback;
  }

  return normalized;
}
