# C&F Remodeling Solutions LLC

Bilingual website for C&F Remodeling Solutions LLC, built with FastAPI, React, TypeScript, Tailwind CSS, Docker Compose, and VS Code Dev Containers.

## Local Setup

1. Copy `.env.example` to `.env`.
2. Update the public phone, email, service area, and optional SMTP settings.
3. Start the app:

```bash
docker compose up --build
```

Frontend: http://localhost:5173  
Backend health: http://localhost:8000/health

## Dev Container

Open the folder in VS Code and choose **Reopen in Container**. The dev container starts the frontend and backend services from `docker-compose.yml`.

## SMTP Behavior

If SMTP variables are configured, estimate requests are emailed to `ESTIMATE_RECIPIENT_EMAIL`. If SMTP is not configured, requests are logged by the backend so local development still works. If SMTP delivery fails, the API still accepts the request and returns `email_sent: false` instead of showing a server error to the visitor.

## Deploy Notes

The frontend is a Vite SPA. Production hosting must rewrite unknown paths to `index.html` so direct links like `/gallery` load correctly.

- Netlify-style hosts: `frontend/public/_redirects` contains `/* /index.html 200`.
- Vercel: `frontend/vercel.json` rewrites all routes to `index.html`.
- Nginx/static hosts: use `try_files $uri $uri/ /index.html;`.

For production CORS, set `APP_ENV=production` and set `CORS_ORIGINS` to the deployed frontend origin only. Keep localhost origins for development.

## Content Policy

Unsplash and placeholder imagery has been removed. The gallery uses local approved visual assets until real, verified project photos are available. Sample reviews have been removed; add the reviews section back only after customer reviews are verified and approved for publication.

## Checklist Status

The remediation checklist and latest verification results are documented in `CHECKLIST.md`.
