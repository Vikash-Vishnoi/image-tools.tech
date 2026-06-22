export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getBackendApiUrl(): string {
  const configured =
    process.env.BACKEND_API_URL?.trim() || process.env.NEXT_PUBLIC_BACKEND_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:8787";
  }

  throw new Error("BACKEND_API_URL is not configured");
}

export async function POST(request: Request): Promise<Response> {
  const targetUrl = `${getBackendApiUrl()}/v1/convert`;
  const body = await request.arrayBuffer();
  const contentType = request.headers.get("content-type") ?? "application/octet-stream";

  const upstream = await fetch(targetUrl, {
    method: "POST",
    headers: {
      "content-type": contentType,
      accept: request.headers.get("accept") ?? "*/*",
    },
    body,
    cache: "no-store",
  });

  const headers = new Headers();
  const forwardedHeaders = [
    "content-type",
    "content-disposition",
    "x-image-tools-output-count",
    "x-image-tools-operation",
    "cache-control",
  ];

  for (const headerName of forwardedHeaders) {
    const value = upstream.headers.get(headerName);
    if (value) {
      headers.set(headerName, value);
    }
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers,
  });
}
