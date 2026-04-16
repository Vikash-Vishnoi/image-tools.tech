import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { TOOLS } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://image-tools.tech";
const NORMALIZED_SITE_URL = SITE_URL.replace(/\/$/, "");
const BUILD_LAST_MODIFIED = new Date().toISOString();

type StaticRoute = {
  path: string;
};

const STATIC_ROUTES: readonly StaticRoute[] = [
  { path: "/" },
  { path: "/image-converter" },
  { path: "/blog" },
  { path: "/about" },
  { path: "/contact" },
  { path: "/feedback" },
  { path: "/privacy-policy" },
  { path: "/terms" },
  { path: "/disclaimer" },
] as const;

function toAbsoluteUrl(path: string): string {
  if (path === "/") {
    return `${NORMALIZED_SITE_URL}/`;
  }

  return `${NORMALIZED_SITE_URL}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: toAbsoluteUrl(route.path),
    changeFrequency: "weekly",
    lastModified: BUILD_LAST_MODIFIED,
  }));

  const toolEntries: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: toAbsoluteUrl(tool.path),
    changeFrequency: "weekly",
    lastModified: BUILD_LAST_MODIFIED,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: toAbsoluteUrl(`/blog/${post.slug}`),
    changeFrequency: "weekly",
    lastModified: post.updatedAt || BUILD_LAST_MODIFIED,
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
