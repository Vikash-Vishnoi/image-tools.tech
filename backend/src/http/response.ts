import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import type { BackendConfig } from "../config.js";
import { contentDisposition } from "../utils/filenames.js";
import { corsHeaders } from "./cors.js";

type ResponseOptions = {
  origin?: string;
  config: BackendConfig;
  headers?: Record<string, string>;
};

function baseHeaders(options: ResponseOptions): Record<string, string> {
  return {
    ...corsHeaders(options.origin, options.config),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    ...options.headers,
  };
}

export function jsonResponse(
  statusCode: number,
  body: unknown,
  options: ResponseOptions
): APIGatewayProxyStructuredResultV2 {
  return {
    statusCode,
    headers: baseHeaders({
      ...options,
      headers: {
        "content-type": "application/json; charset=utf-8",
        ...options.headers,
      },
    }),
    body: JSON.stringify(body),
  };
}

export function emptyResponse(
  statusCode: number,
  options: ResponseOptions
): APIGatewayProxyStructuredResultV2 {
  return {
    statusCode,
    headers: baseHeaders(options),
    body: "",
  };
}

export function binaryResponse(args: {
  statusCode?: number;
  filename: string;
  mimeType: string;
  body: Buffer;
  origin?: string;
  config: BackendConfig;
  headers?: Record<string, string>;
}): APIGatewayProxyStructuredResultV2 {
  const { statusCode = 200, filename, mimeType, body, origin, config, headers } = args;

  return {
    statusCode,
    isBase64Encoded: true,
    headers: baseHeaders({
      origin,
      config,
      headers: {
        "content-type": mimeType,
        "content-length": String(body.length),
        "content-disposition": contentDisposition(filename),
        ...headers,
      },
    }),
    body: body.toString("base64"),
  };
}
