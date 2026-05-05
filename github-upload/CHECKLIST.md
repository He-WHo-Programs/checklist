# Project Checklist Status

Last verified: 2026-05-05

## UI and Content

- [x] Improved UI structure and presentation.
- [x] Removed Unsplash and remote placeholder image references.
- [x] Replaced temporary image references with local project assets in `frontend/src/assets/approved-remodeling-assets.ts`.
- [x] Removed sample reviews from the public UI until real customer reviews are verified and approved.
- [x] Corrected `.env.example` public phone, email, and service area values.

Note: current gallery/hero visuals are local approved-style assets, not real customer project photos. Replace them with verified real project photos when available if production approval requires actual job images.

## Routing and Deploy

- [x] Added SPA routing support for direct `/gallery` loads.
- [x] Added Netlify-style rewrite file at `frontend/public/_redirects`.
- [x] Added Vercel rewrite config at `frontend/vercel.json`.
- [x] Documented Nginx/static host rewrite guidance in `README.md`.

## Form and API Behavior

- [x] Added field-level frontend validation.
- [x] Added HTML form attributes such as `required`, `type`, `autocomplete`, `minLength`, `pattern`, and `inputMode`.
- [x] Added accessible validation/error messaging with `aria-invalid`, `aria-describedby`, and live status messaging.
- [x] Handled frontend API failures with user-facing error messaging.
- [x] Handled SMTP delivery failures without returning a 500 response to the user.
- [x] Separated CORS behavior for development and production.

## Dependencies and SEO

- [x] Replaced `latest` frontend dependency ranges with explicit versions.
- [x] Added favicon.
- [x] Added web manifest.
- [x] Added canonical URL.
- [x] Added Open Graph metadata.
- [x] Added bilingual SEO metadata and alternate language links.

## Tests Added

- [x] Frontend tests for required-field validation.
- [x] Frontend tests for invalid email validation.
- [x] Frontend tests for API failure handling.
- [x] Frontend tests for direct `/gallery` navigation.
- [x] Backend tests for SMTP failure handling.
- [x] Backend tests for development and production CORS behavior.

## Verification Results

Frontend, run from `frontend/`:

```powershell
npm ci
npm run lint
npm run test
npm run build
```

Result:

- `npm ci`: passed, 0 vulnerabilities.
- `npm run lint`: passed.
- `npm run test`: passed, 6 tests.
- `npm run build`: passed.

Backend, run from `backend/`:

```powershell
$env:PYTHONPATH='.'
uv run --with-requirements requirements-dev.txt pytest tests
```

Result:

- `pytest`: passed, 6 tests.
