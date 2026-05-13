# ImgTools

Repo layout:

- `frontend/` - Next.js (App Router) image tools website
- `backend/` - serverless image/PDF processing API for AWS Lambda or similar Node runtimes
- `deploy/` - Nginx + PM2 deployment configs for Ubuntu VM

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

## Deploy on Render (production)

This repo includes a Render Blueprint config at `render.yaml`.

Important:
- Use production start (`npm run start:prod`), not `npm run dev`.
- Running dev mode behind strict CSP can show React eval warnings by design.

Recommended setup:
1. Create a new Web Service from the repo (or Blueprint).
2. Ensure service uses `frontend/` as root directory.
3. Build command: `npm ci && npm run build`.
4. Start command: `npm run start:prod`.
5. Set env vars in Render:
   - `NEXT_PUBLIC_SITE_URL=https://<your-render-domain-or-custom-domain>`
   - `NEXT_PUBLIC_GA_ID` (optional)
   - `NEXT_PUBLIC_GOOGLE_VERIFICATION` (optional)
   - `NEXT_PUBLIC_TWITTER_CREATOR` (optional)
