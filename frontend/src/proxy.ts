import { NextRequest, NextResponse } from "next/server";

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

  if (!requestHost || isLocalHost(requestHost)) {
    return NextResponse.next();
  }

  const canonicalHost = getCanonicalHost();

  // If no explicit canonical host is configured, do not force redirects.
  if (!canonicalHost) {
    return NextResponse.next();
  }

  // Already on canonical host — continue normally
  if (requestHost === canonicalHost) {
    return NextResponse.next();
  }

  // Redirect any non-canonical host (Vercel .vercel.app, Render .onrender.com, etc.)
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.protocol = "https:";
  redirectUrl.host = canonicalHost;

  return NextResponse.redirect(redirectUrl, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|fonts/|og/|deferred-footer.css).*)"],
};
