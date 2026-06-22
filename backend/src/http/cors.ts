import type { BackendConfig } from "../config.js";

export function corsHeaders(origin: string | undefined, config: BackendConfig): Record<string, string> {
  const allowed = config.corsOrigins;
  const allowAll = allowed.includes("*");
  const requestOrigin = origin?.trim();

  const allowOrigin =
    allowAll || !requestOrigin
      ? "*"
      : allowed.includes(requestOrigin)
        ? requestOrigin
        : allowed[0] ?? "*";

  return {
    "access-control-allow-origin": allowOrigin,
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "content-type,accept",
    "access-control-expose-headers":
      "content-disposition,x-image-tools-output-count,x-image-tools-operation",
    "access-control-max-age": "86400",
    vary: "origin",
  };
}
