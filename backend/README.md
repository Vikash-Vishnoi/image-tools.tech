# Image Tools Backend

Serverless backend for the existing Image Tools frontend. It is built for AWS Lambda HTTP API, but the handler is plain Node.js and can also run behind Lambda Function URLs, Render, Fly, Railway, or any Node serverless adapter.

## What It Supports

- Image format conversion: JPG, PNG, WebP, AVIF, HEIC/HEIF when the deployed `sharp` build can decode it.
- Image compression by quality or target bytes.
- Image resize with preset/custom dimensions and optional target bytes.
- Image to PDF with A3, A4, A5, Letter, Legal, or image-fit pages.
- PDF to image using `pdfjs-dist` plus `@napi-rs/canvas`.
- Multiple outputs are returned as a ZIP; one output is returned as the binary file.

## API

### `GET /health`

Returns service status and configured limits.

### `GET /v1/capabilities`

Returns the supported operations, formats, page sizes, and limits.

### `POST /v1/convert`

Send `multipart/form-data`:

- `operation`: JSON string.
- `files`: one or more uploaded files.

Example operation payloads:

```json
{ "kind": "format", "outputFormat": "webp", "qualityPercent": 90 }
```

```json
{ "kind": "compress", "targetKb": 200, "maxWidth": 1920 }
```

```json
{ "kind": "resize", "width": 413, "height": 531, "targetKb": 200 }
```

```json
{ "kind": "image-to-pdf", "pageSize": "a4", "marginMm": 10, "jpegQualityPercent": 95 }
```

```json
{ "kind": "pdf-to-image", "outputFormat": "jpg", "qualityPercent": 90, "scale": 2 }
```

The endpoint also accepts JSON for non-browser clients:

```json
{
  "operation": { "kind": "format", "outputFormat": "jpg" },
  "files": [
    {
      "filename": "sample.png",
      "mimeType": "image/png",
      "base64": "..."
    }
  ]
}
```

## Local Development

```bash
cd backend
npm install
npm run dev
```

Local server URL: `http://localhost:8787`.

## Deploy To AWS Lambda

This backend already targets AWS Lambda through `serverless.yml`. Deploy it from Linux, not from a Windows `node_modules` folder, because `sharp` and `@napi-rs/canvas` install platform-specific native binaries.

### Recommended: GitHub Actions

Use the included workflow at `.github/workflows/deploy-backend.yml`.

1. Add one AWS credential option to GitHub repository secrets:
   - Preferred: `AWS_ROLE_TO_ASSUME` for GitHub OIDC.
   - Simple alternative: `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.
2. Open **Actions** -> **Deploy backend to AWS** -> **Run workflow**.
3. Use:
   - `stage`: `prod`
   - `region`: `ap-south-1`
   - `frontend_origin`: `https://image-tools.tech`
   - `cors_origins`: `https://image-tools.tech`

The workflow runs `npm ci`, type-checks, tests, builds, packages, verifies that the ZIP contains Linux native binaries, then deploys.

### Local Linux Deploy

```bash
cd backend
npm ci
npm run check
npm test
npm run build
FRONTEND_ORIGIN=https://image-tools.tech \
CORS_ORIGINS=https://image-tools.tech \
npx serverless deploy --stage prod --region ap-south-1
```

If you are on Windows, use GitHub Actions, WSL2, or a Linux Docker/CI build. A local Windows package will contain `sharp-win32` / `canvas-win32` binaries and will fail inside Lambda.

### AWS Limits

Direct API Gateway + Lambda proxy uploads are only suitable for small files. AWS documents a 10 MB HTTP API payload limit and a 6 MB synchronous Lambda request/response payload limit, and HTTP API integrations also time out at 30 seconds. The Serverless defaults therefore cap direct upload and output bytes at 4 MB:

- `MAX_FILE_BYTES=4194304`
- `MAX_TOTAL_INPUT_BYTES=4194304`
- `MAX_OUTPUT_BYTES=4194304`

For larger images/PDFs, use an S3 presigned upload + async job flow, or run this backend on a container/server platform instead of direct API Gateway -> Lambda.

## Environment

See `.env.example`. In production, set at least:

- `CORS_ORIGINS=https://image-tools.tech`
- `MAX_FILE_BYTES`
- `MAX_TOTAL_INPUT_BYTES`
- `MAX_OUTPUT_BYTES`
- `SHARP_CONCURRENCY=1`

## Frontend Contract

Set the frontend environment variable to the deployed API origin:

```bash
NEXT_PUBLIC_BACKEND_API_URL=https://your-api-id.execute-api.ap-south-1.amazonaws.com
NEXT_PUBLIC_MAX_BACKEND_FILE_BYTES=4194304
```

Then send the selected files with the operation JSON to `/v1/convert`. Read `content-disposition` for the filename. If `x-image-tools-output-count` is greater than `1`, the response body is a ZIP.
