const INDEXNOW_API_URL = "https://api.indexnow.org/indexnow";
export const INDEXNOW_KEY = "98cdd76b400d4effa6ed9a1e1d46a666";
export const INDEXNOW_KEY_LOCATION_PATH = `/${INDEXNOW_KEY}.txt`;

const DEFAULT_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://image-tools.tech";

function getSiteOrigin(): string {
  return new URL(DEFAULT_SITE_URL).origin;
}

function normalizeUrl(value: string, siteOrigin: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    throw new Error("IndexNow URLs must not be empty");
  }

  if (trimmed.startsWith("/")) {
    return new URL(trimmed, siteOrigin).href;
  }

  const url = new URL(trimmed);
  if (url.origin !== siteOrigin) {
    throw new Error("IndexNow only accepts URLs from the configured site origin");
  }

  return url.href;
}

export function buildIndexNowRequest(urls: string[]): RequestInit {
  const siteOrigin = getSiteOrigin();
  const host = new URL(siteOrigin).host;
  const urlList = [...new Set(urls.map((url) => normalizeUrl(url, siteOrigin)))];

  if (urlList.length === 0) {
    throw new Error("IndexNow requires at least one URL");
  }

  return {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${siteOrigin}${INDEXNOW_KEY_LOCATION_PATH}`,
      urlList,
    }),
  };
}

export async function submitIndexNow(urls: string[]): Promise<Response> {
  return fetch(INDEXNOW_API_URL, {
    ...buildIndexNowRequest(urls),
    cache: "no-store",
  });
}