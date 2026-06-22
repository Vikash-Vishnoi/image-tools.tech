# ImgTools

Repo layout:

- `frontend/` - Next.js (App Router) image tools website
- `backend/` - serverless image/PDF processing API for AWS Lambda or similar Node runtimes

## Local development

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend API:

```bash
cd backend
npm install
npm run dev
```

## Production build

```bash
cd frontend
npm run build
npm run start:prod
```

Backend:

```bash
cd backend
npm run build
```

## Deploy AWS backend and connect frontend

The backend is ready for AWS Lambda + API Gateway through `backend/serverless.yml`.
Deploy it from Linux because native dependencies such as `sharp` and
`@napi-rs/canvas` must be installed for Lambda's Linux runtime.

Recommended backend deployment:

1. Push this repo to GitHub.
2. Add GitHub repository secrets:
   - Preferred: `AWS_ROLE_TO_ASSUME` for GitHub OIDC.
   - Or: `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.
3. Run **Actions -> Deploy backend to AWS**.
4. Use `prod`, `ap-south-1`, and `https://image-tools.tech` for the stage, region,
   frontend origin, and CORS origins unless your production domain differs.
5. Copy the API Gateway endpoint from the workflow's `serverless info` output.

Frontend integration options:

```bash
# Direct browser calls to API Gateway. Fastest path, requires backend CORS.
NEXT_PUBLIC_BACKEND_API_URL=https://your-api-id.execute-api.ap-south-1.amazonaws.com
NEXT_PUBLIC_MAX_BACKEND_FILE_BYTES=4194304
```

```bash
# Same-origin proxy through the Next.js /api/convert route.
BACKEND_API_URL=https://your-api-id.execute-api.ap-south-1.amazonaws.com
NEXT_PUBLIC_BACKEND_API_URL=
NEXT_PUBLIC_MAX_BACKEND_FILE_BYTES=4194304
```

For AWS Lambda direct uploads, keep the frontend limit at `4194304` bytes.
Larger uploads need an S3 presigned upload + async job flow or a container backend.

## Deploy frontend on Render

Create a Render Web Service manually from this repository.

Important:
- Use production start (`npm run start:prod`), not `npm run dev`.
- Running dev mode behind strict CSP can show React eval warnings by design.

Recommended setup:
1. Create a new Web Service from the repo.
2. Set root directory to `frontend/`.
3. Build command: `npm ci && npm run build`.
4. Start command: `npm run start:prod`.
5. Set env vars in Render:
   - `NEXT_PUBLIC_SITE_URL=https://<your-render-domain-or-custom-domain>`
   - `NEXT_PUBLIC_BACKEND_API_URL=https://<aws-api-gateway-origin>` for direct backend calls
   - `NEXT_PUBLIC_MAX_BACKEND_FILE_BYTES=4194304`
   - `NEXT_PUBLIC_GA_ID` (optional)
   - `NEXT_PUBLIC_GOOGLE_VERIFICATION` (optional)
   - `NEXT_PUBLIC_TWITTER_CREATOR` (optional)

## Deploy frontend on Vercel

Recommended setup:
1. Import the repository.
2. Set root directory to `frontend/`.
3. Keep the framework preset as Next.js.
4. Set the same frontend environment variables listed above.
