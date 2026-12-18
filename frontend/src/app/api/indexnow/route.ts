export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { submitIndexNow } from "@/lib/indexnow";

type IndexNowBody = {
  url?: string;
  urls?: string[];
};

function collectUrls(body: IndexNowBody): string[] {
  const urls = [body.url, ...(body.urls ?? [])].filter((value): value is string => {
    return typeof value === "string" && value.trim().length > 0;
  });

  return [...new Set(urls)];
}

export async function POST(request: Request): Promise<Response> {
  let body: IndexNowBody;

  try {
    body = (await request.json()) as IndexNowBody;
  } catch {
    return Response.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  const urls = collectUrls(body);
  if (urls.length === 0) {
    return Response.json({ error: "Provide at least one url or urls entry" }, { status: 400 });
  }

  try {
    const upstream = await submitIndexNow(urls);
    const responseBody = await upstream.text();

    return Response.json(
      {
        ok: upstream.ok,
        submitted: urls,
        upstreamStatus: upstream.status,
        upstreamResponse: responseBody,
      },
      { status: upstream.ok ? 200 : 502 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to submit IndexNow request";
    return Response.json({ error: message }, { status: 500 });
  }
}