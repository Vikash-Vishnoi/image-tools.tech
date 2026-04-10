import { NextRequest, NextResponse } from "next/server";

const FALLBACK_CANONICAL_HOST = "image-tools.tech";

function getCanonicalHost(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    return FALLBACK_CANONICAL_HOST;
  }

  try {
    return new URL(siteUrl).host.toLowerCase();
  } catch {
    return FALLBACK_CANONICAL_HOST;
  }
}

function getRequestHost(request: NextRequest): string {
  const hostHeader = request.headers.get("host") ?? "";
  return hostHeader.split(":")[0].toLowerCase();
}

function isLocalHost(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1";
}

export function middleware(request: NextRequest) {
  const requestHost = getRequestHost(request);

  if (!requestHost || isLocalHost(requestHost)) {
    return NextResponse.next();
  }

  const canonicalHost = getCanonicalHost();

  // Already on canonical host — continue normally
  if (requestHost === canonicalHost) {
    return NextResponse.next();
  }

  // Redirect any non-canonical host (Vercel preview .vercel.app, old Render .onrender.com, etc.)
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.protocol = "https:";
  redirectUrl.host = canonicalHost;

  return NextResponse.redirect(redirectUrl, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|fonts/|og/|deferred-footer.css).*)"],
};
