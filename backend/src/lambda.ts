import type { APIGatewayProxyEventV2, APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import { getConfig } from "./config.js";
import { isHttpError, methodNotAllowed, notFound } from "./domain/errors.js";
import { getHeader, getMethod, getPath } from "./http/request.js";
import { emptyResponse, jsonResponse } from "./http/response.js";
import { capabilities } from "./api/capabilities.js";
import { handleConvert } from "./api/convert.js";

export async function handler(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyStructuredResultV2> {
  const config = getConfig();
  const origin = getHeader(event, "origin");
  const method = getMethod(event).toUpperCase();
  const path = getPath(event);

  try {
    if (method === "OPTIONS") {
      return emptyResponse(204, { origin, config });
    }

    if ((path === "/" || path === "/health" || path === "/v1/health") && method === "GET") {
      return jsonResponse(
        200,
        {
          ok: true,
          service: "image-tools-backend",
          limits: capabilities(config).limits,
        },
        { origin, config }
      );
    }

    if (path === "/v1/capabilities" && method === "GET") {
      return jsonResponse(200, capabilities(config), { origin, config });
    }

    if (path === "/v1/convert") {
      if (method !== "POST") throw methodNotAllowed("POST is required for /v1/convert");
      return await handleConvert({ event, config, origin });
    }

    throw notFound();
  } catch (error) {
    if (isHttpError(error)) {
      return jsonResponse(
        error.statusCode,
        {
          error: {
            code: error.code,
            message: error.message,
            details: error.details,
          },
        },
        { origin, config }
      );
    }

    console.error("Unhandled backend error", error);
    return jsonResponse(
      500,
      {
        error: {
          code: "internal_error",
          message: "Conversion failed unexpectedly",
        },
      },
      { origin, config }
    );
  }
}
