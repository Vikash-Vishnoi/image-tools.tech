# ImgTools

Repo layout:

- `frontend/` - Next.js (App Router) image tools website
- `backend/` - legacy AWS Lambda API (unused; conversions now run in the browser)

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

## Conversions run in the browser

All conversions (format, compress, resize, image to PDF, PDF to image, HEIC) run on
the visitor's device with Web Workers, canvas and WASM. Files are never uploaded, and
no server or AWS account is needed. The entry point is `frontend/src/lib/localConversion.ts`.

The `backend/` folder (AWS Lambda API) is no longer used by the frontend. It is kept
only for reference and can be deleted.

Optional frontend limit (default 50 MB per file):

```bash
NEXT_PUBLIC_MAX_INPUT_FILE_BYTES=52428800
```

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
   - `NEXT_PUBLIC_GA_ID` (optional)
   - `NEXT_PUBLIC_GOOGLE_VERIFICATION` (optional)
   - `NEXT_PUBLIC_TWITTER_CREATOR` (optional)

## Deploy frontend on Vercel

Recommended setup:
1. Import the repository.
2. Set root directory to `frontend/`.
3. Keep the framework preset as Next.js.
4. Set the same frontend environment variables listed above.
