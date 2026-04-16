import type { Metadata } from "next";
import type { ToolDefinition } from "@/lib/seo/types";
import { normalizeSeoText } from "@/lib/seo/normalize";

const TWITTER_CREATOR = process.env.NEXT_PUBLIC_TWITTER_CREATOR ?? "@imagetoolstech";

type ToolMetadataOverride = {
  title?: string;
  canonicalPath?: `/${string}`;
};

export function getOgSvgPath(slug: string): `/${string}` {
  return `/og/${slug}.png`;
}

const TOOL_METADATA_OVERRIDES: Record<string, ToolMetadataOverride> = {
  "avif-to-jpg": { title: "AVIF to JPG Converter — Free, No Install" },
  "avif-to-pdf": { title: "AVIF to PDF Converter — Free, No Upload" },
  "avif-to-png": { title: "AVIF to PNG Converter — Free, No Upload" },
  "avif-to-webp": { title: "AVIF to WebP Converter — Free, No Upload" },
  "compress-avif": { title: "Compress AVIF Image — Free, No Upload" },
  "compress-heic": { title: "Compress iPhone HEIC Photos — Reduce Size Free" },
  "compress-image": { title: "Compress Image for WhatsApp — Free" },
  "compress-jpg": { title: "Compress JPG Without Losing Quality — Free" },
  "compress-png": { title: "Compress PNG File Size Online — Free" },
  "compress-webp": { title: "Compress WebP Image — Free, No Upload" },
  "heic-to-avif": { title: "HEIC to AVIF Converter — Free, Smaller Files" },
  "heic-to-jpg": {
    title: "HEIC to JPG Converter for India Form Uploads — Free, No Upload",
  },
  "heic-to-pdf": { title: "HEIC to PDF Converter — Free, No Upload" },
  "heic-to-png": { title: "HEIC to PNG Converter — Free, No Upload" },
  "heic-to-webp": { title: "HEIC to WebP Converter — Free, No Upload" },
  "image-converter": { title: "Universal Image Converter — Free Online" },
  "image-to-pdf": { title: "Image to PDF Converter — Free, No Upload" },
  "jpg-to-avif": { title: "JPG to AVIF Converter — Free, No Upload" },
  "jpg-to-pdf": { title: "JPG to PDF Converter — Free, No Watermark" },
  "jpg-to-png": { title: "JPG to PNG Converter — Free, No Upload" },
  "jpg-to-webp": { title: "JPG to WebP Converter — Free, No Upload" },
  "png-to-avif": { title: "PNG to AVIF Converter — Free, No Upload" },
  "png-to-jpg": { title: "PNG to JPG Converter — Free, No Upload" },
  "png-to-pdf": { title: "PNG to PDF Converter — Free, No Upload" },
  "resize-avif": { title: "Resize AVIF Image — Free, No Upload" },
  "resize-facebook-cover": {
    title: "Facebook Cover Photo Size â€” 820x312 Resizer Free",
  },
  "resize-heic": { title: "Resize HEIC Image — Free, No Upload" },
  "resize-image": { title: "Resize Image â€” Passport, WhatsApp, Instagram Free" },
  "resize-image-to-200kb": {
    title: "Resize Image to 200KB for Govt Forms â€” Free Online",
  },
  "resize-instagram-post": {
    title: "Resize for Instagram Post â€” 1080x1080 Free",
  },
  "resize-instagram-story": {
    title: "Instagram Story Resize â€” 1080x1920 Free",
  },
  "resize-jpg": { title: "Resize JPG Image — Free, No Upload" },
  "resize-png": { title: "Resize PNG Image — Free, No Upload" },
  "resize-passport-photo": {
    title: "Passport Photo Resize for India Forms â€” 35x45mm Free",
  },
  "resize-product-square": {
    title: "Resize Product Image Square â€” Amazon Flipkart Free",
  },
  "resize-signature-upload": {
    title: "Resize Signature for India Form Upload â€” Under 10KB",
  },
  "resize-aadhar-photo": {
    title: "Aadhaar Photo Resize for UIDAI Upload â€” Under 200KB",
  },
  "resize-webp": { title: "Resize WebP Image — Free, No Upload" },
  "webp-to-avif": { title: "WebP to AVIF Converter — Free, Smaller Files" },
  "webp-to-jpg": { title: "WebP to JPG Converter — Free, No Upload" },
  "webp-to-pdf": { title: "WebP to PDF Converter — Free, No Upload" },
  "webp-to-png": { title: "WebP to PNG Converter â€” Transparent BG, Free" },
};

export function generateToolMetadata(tool: ToolDefinition): Metadata {
  const override = TOOL_METADATA_OVERRIDES[tool.slug];
  const title = normalizeSeoText(override?.title ?? tool.title);
  const description = normalizeSeoText(tool.description);
  const canonicalPath = override?.canonicalPath ?? tool.path;
  const ogImage = getOgSvgPath(tool.slug);

  return {
    title,
    description,
    keywords: tool.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalPath,
      locale: "en_IN",
      siteName: "Image Tools",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: TWITTER_CREATOR,
      images: [ogImage],
    },
  };
}
