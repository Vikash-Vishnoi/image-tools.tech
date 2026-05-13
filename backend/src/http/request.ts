import type { APIGatewayProxyEventV2 } from "aws-lambda";

export function getHeader(event: APIGatewayProxyEventV2, name: string): string | undefined {
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(event.headers ?? {})) {
    if (key.toLowerCase() === lower) return value;
  }
  return undefined;
}

export function getMethod(event: APIGatewayProxyEventV2): string {
  return event.requestContext?.http?.method ?? "GET";
}

export function getPath(event: APIGatewayProxyEventV2): string {
  const rawPath = event.rawPath || "/";
  return rawPath.replace(/\/+$/, "") || "/";
}

export function readBodyBuffer(event: APIGatewayProxyEventV2): Buffer {
  if (!event.body) return Buffer.alloc(0);
  return event.isBase64Encoded
    ? Buffer.from(event.body, "base64")
    : Buffer.from(event.body, "utf8");
}
