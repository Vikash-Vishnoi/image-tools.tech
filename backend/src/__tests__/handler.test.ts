import { describe, expect, it } from "vitest";
import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { handler } from "../lambda.js";

const tinyPng =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=";

function eventFor(payload: unknown): APIGatewayProxyEventV2 {
  return {
    version: "2.0",
    routeKey: "POST /v1/convert",
    rawPath: "/v1/convert",
    rawQueryString: "",
    headers: {
      "content-type": "application/json",
    },
    requestContext: {
      accountId: "test",
      apiId: "test",
      domainName: "test",
      domainPrefix: "test",
      http: {
        method: "POST",
        path: "/v1/convert",
        protocol: "HTTP/1.1",
        sourceIp: "127.0.0.1",
        userAgent: "vitest",
      },
      requestId: "test",
      routeKey: "POST /v1/convert",
      stage: "test",
      time: new Date(0).toISOString(),
      timeEpoch: 0,
    },
    isBase64Encoded: true,
    body: Buffer.from(JSON.stringify(payload)).toString("base64"),
  };
}

describe("handler", () => {
  it("converts an uploaded PNG to JPEG", async () => {
    const response = await handler(
      eventFor({
        operation: { kind: "format", outputFormat: "jpg", qualityPercent: 80 },
        files: [{ filename: "tiny.png", mimeType: "image/png", base64: tinyPng }],
      })
    );

    expect(response.statusCode).toBe(200);
    expect(response.headers?.["content-type"]).toBe("image/jpeg");
    expect(response.headers?.["content-disposition"]).toContain("tiny.jpg");
    expect(response.headers?.["x-image-tools-output-count"]).toBe("1");
    expect(Buffer.from(response.body ?? "", "base64").length).toBeGreaterThan(100);
  });
});
