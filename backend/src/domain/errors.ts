export type ErrorDetails = Record<string, unknown> | undefined;

export class HttpError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly details: ErrorDetails;

  constructor(statusCode: number, code: string, message: string, details?: ErrorDetails) {
    super(message);
    this.name = "HttpError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export function badRequest(message: string, details?: ErrorDetails): HttpError {
  return new HttpError(400, "bad_request", message, details);
}

export function payloadTooLarge(message: string, details?: ErrorDetails): HttpError {
  return new HttpError(413, "payload_too_large", message, details);
}

export function unsupportedMediaType(message: string, details?: ErrorDetails): HttpError {
  return new HttpError(415, "unsupported_media_type", message, details);
}

export function notFound(message = "Route not found"): HttpError {
  return new HttpError(404, "not_found", message);
}

export function methodNotAllowed(message = "Method not allowed"): HttpError {
  return new HttpError(405, "method_not_allowed", message);
}

export function isHttpError(error: unknown): error is HttpError {
  return error instanceof HttpError;
}
