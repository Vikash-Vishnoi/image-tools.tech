import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { TOOLS } from "@/lib/seo";
import { getLastModifiedDate, toDateOnly } from "@/lib/sitemap";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://image-tools.tech";
const NORMALIZED_SITE_URL = SITE_URL.replace(/\/$/, "");

type StaticRoute = {
  path: string;
  sourceFile: string;
};

const STATIC_ROUTES: readonly StaticRoute[] = [
  { path: "/", sourceFile: "src/app/page.tsx" },
  { path: "/image-converter", sourceFile: "src/app/image-converter/page.tsx" },
  { path: "/blog", sourceFile: "src/app/blog/page.tsx" },
  { path: "/about", sourceFile: "src/app/about/page.tsx" },
  { path: "/contact", sourceFile: "src/app/contact/page.tsx" },
  { path: "/feedback", sourceFile: "src/app/feedback/page.tsx" },
  { path: "/privacy-policy", sourceFile: "src/app/privacy-policy/page.tsx" },
  { path: "/terms", sourceFile: "src/app/terms/page.tsx" },
  { path: "/disclaimer", sourceFile: "src/app/disclaimer/page.tsx" },
] as const;

/**
 * Tool pages are generated from shared data (lib/seo/toolData.ts) and shared client
 * components, so git history of each page.tsx does not reflect real content changes.
 * Bump this date whenever titles, descriptions or on-page copy change site-wide so
 * Google sees the pages as updated and recrawls them.
 */
const TOOL_CONTENT_UPDATED = "2026-12-18";

function latest(a: string, b: string): string {
  return a >= b ? a : b;
}

function toAbsoluteUrl(path: string): string {
  if (path === "/") {
    return `${NORMALIZED_SITE_URL}/`;
  }

  return `${NORMALIZED_SITE_URL}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: toAbsoluteUrl(route.path),
    lastModified:
      route.path === "/" || route.path === "/image-converter"
        ? latest(getLastModifiedDate(route.sourceFile), TOOL_CONTENT_UPDATED)
        : getLastModifiedDate(route.sourceFile),
  }));

  const toolEntries: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: toAbsoluteUrl(tool.path),
    lastModified: latest(getLastModifiedDate(`src/app${tool.path}/page.tsx`), TOOL_CONTENT_UPDATED),
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: toAbsoluteUrl(`/blog/${post.slug}`),
    lastModified: toDateOnly(post.updatedAt),
  }));

  const seen = new Set<string>();

  return [...staticEntries, ...toolEntries, ...blogEntries].filter((entry) => {
    if (seen.has(entry.url)) {
      return false;
    }

    seen.add(entry.url);
    return true;
  });
}
