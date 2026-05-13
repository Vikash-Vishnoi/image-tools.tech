import { createServer } from "node:http";
import { Buffer } from "node:buffer";
import { randomUUID } from "node:crypto";
import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { getConfig } from "./config.js";
import { handler } from "./lambda.js";

function toHeaders(headers: APIGatewayProxyEventV2["headers"]): Record<string, string> {
  const normalized: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers ?? {})) {
    if (value !== undefined) normalized[key.toLowerCase()] = value;
  }
  return normalized;
}

const config = getConfig();

const server = createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const body = Buffer.concat(chunks);
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
  const headers = toHeaders(req.headers as Record<string, string | undefined>);

  const event: APIGatewayProxyEventV2 = {
    version: "2.0",
    routeKey: "$default",
    rawPath: url.pathname,
    rawQueryString: url.searchParams.toString(),
    headers,
    requestContext: {
      accountId: "local",
      apiId: "local",
      domainName: req.headers.host ?? "localhost",
      domainPrefix: "local",
      http: {
        method: req.method ?? "GET",
        path: url.pathname,
        protocol: "HTTP/1.1",
        sourceIp: req.socket.remoteAddress ?? "127.0.0.1",
        userAgent: req.headers["user-agent"] ?? "local",
      },
      requestId: randomUUID(),
      routeKey: "$default",
      stage: "$default",
      time: new Date().toISOString(),
      timeEpoch: Date.now(),
    },
    isBase64Encoded: true,
    body: body.length > 0 ? body.toString("base64") : undefined,
  };

  const result = await handler(event);
  res.statusCode = result.statusCode ?? 200;

  for (const [key, value] of Object.entries(result.headers ?? {})) {
    if (value !== undefined) res.setHeader(key, String(value));
  }

  const responseBody = result.body
    ? result.isBase64Encoded
      ? Buffer.from(result.body, "base64")
      : Buffer.from(result.body)
    : Buffer.alloc(0);

  res.end(responseBody);
});

server.listen(config.port, () => {
  console.log(`Image Tools backend listening on http://localhost:${config.port}`);
});
