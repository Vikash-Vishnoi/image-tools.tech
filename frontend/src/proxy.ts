import { NextRequest, NextResponse } from "next/server";

const isProd = process.env.NODE_ENV === "production";

function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function envOrigins(...names: string[]): string[] {
  const origins = new Set<string>();

  for (const name of names) {
    const rawValue = process.env[name];
    if (!rawValue) continue;

    for (const value of rawValue.split(",")) {
      const trimmed = value.trim();
      if (!trimmed) continue;

      try {
        origins.add(new URL(trimmed).origin);
      } catch {
        // Ignore malformed env values rather than breaking every page response.
      }
    }
  }

  return [...origins];
}

function buildCsp(nonce: string): string {
  const backendConnectSrc = envOrigins("NEXT_PUBLIC_BACKEND_API_URL", "BACKEND_API_URL");

  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'wasm-unsafe-eval'",
    ...(isProd ? [] : ["'unsafe-eval'"]),
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://va.vercel-scripts.com",
    "https://vercel.live",
  ].join(" ");

  const connectSrc = [
    "'self'",
    ...backendConnectSrc,
    "https://www.google-analytics.com",
    "https://region1.google-analytics.com",
    "https://www.googletagmanager.com",
    "https://vitals.vercel-insights.com",
    "https://vercel.live",
  ].join(" ");

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data: https://fonts.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    `script-src ${scriptSrc}`,
    `connect-src ${connectSrc}`,
    "frame-src https://vercel.live",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

function getCanonicalHost(): string | null {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    return null;
  }

  try {
    return new URL(siteUrl).host.toLowerCase();
  } catch {
    return null;
  }
}

function getRequestHost(request: NextRequest): string {
  const hostHeader = request.headers.get("host") ?? "";
  return hostHeader.split(":")[0].toLowerCase();
}

function isLocalHost(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1";
}

export function proxy(request: NextRequest) {
  const requestHost = getRequestHost(request);
  const canonicalHost = getCanonicalHost();

  // Redirect any non-canonical host (Vercel .vercel.app, Render .onrender.com, etc.)
  // when explicit canonical host is configured.
  if (
    requestHost &&
    !isLocalHost(requestHost) &&
    canonicalHost &&
    requestHost !== canonicalHost
  ) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.protocol = "https:";
    redirectUrl.host = canonicalHost;
    return NextResponse.redirect(redirectUrl, 301);
  }

  const nonce = generateCspNonce();
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set("Content-Security-Policy", buildCsp(nonce));
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon-48x48.png|favicon-96x96.png|icon.png|icon-192x192.png|apple-touch-icon.png|site.webmanifest|fonts/|og/).*)",
  ],
};
