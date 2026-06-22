import type { APIGatewayProxyEventV2 } from "aws-lambda";
import type { BackendConfig } from "../config.js";
import { badRequest, unsupportedMediaType } from "../domain/errors.js";
import type { ConversionOperation, UploadedFile } from "../domain/types.js";
import { getHeader, readBodyBuffer } from "../http/request.js";
import { binaryResponse } from "../http/response.js";
import { parseJsonUpload } from "../http/jsonUpload.js";
import { parseMultipart } from "../http/multipart.js";
import { packageOutputs } from "../processing/packageOutput.js";
import { parseOperation, parseOperationFromFields } from "../processing/operation.js";
import { processConversion } from "../processing/processor.js";

type ParsedConvertRequest = {
  files: UploadedFile[];
  operation: ConversionOperation;
};

async function parseConvertRequest(
  event: APIGatewayProxyEventV2,
  config: BackendConfig
): Promise<ParsedConvertRequest> {
  const contentType = getHeader(event, "content-type") ?? "";
  const normalizedContentType = contentType.toLowerCase();
  const body = readBodyBuffer(event);

  if (normalizedContentType.includes("multipart/form-data")) {
    const parsed = await parseMultipart({ body, contentType, config });
    return {
      files: parsed.files,
      operation: parseOperationFromFields(parsed.fields),
    };
  }

  if (normalizedContentType.includes("application/json")) {
    const parsed = parseJsonUpload(body, config);
    return {
      files: parsed.files,
      operation: parseOperation(parsed.operation),
    };
  }

  if (!contentType) {
    throw badRequest("content-type header is required");
  }

  throw unsupportedMediaType("Use multipart/form-data or application/json");
}

export async function handleConvert(args: {
  event: APIGatewayProxyEventV2;
  config: BackendConfig;
  origin?: string;
}) {
  const { event, config, origin } = args;
  const { files, operation } = await parseConvertRequest(event, config);
  const outputs = await processConversion({ files, operation, config });
  const packaged = await packageOutputs({ outputs, config });

  return binaryResponse({
    filename: packaged.filename,
    mimeType: packaged.mimeType,
    body: packaged.body,
    origin,
    config,
    headers: {
      "x-image-tools-output-count": String(packaged.outputCount),
      "x-image-tools-operation": operation.kind,
    },
  });
}
