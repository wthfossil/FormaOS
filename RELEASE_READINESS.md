# Release readiness

Forma is a static client-side Vite application. It does not currently require the FastAPI/MongoDB scaffold, external APIs, credentials, or environment variables.

## Vercel
- Framework preset: Vite
- Root directory: `frontend`
- Install command: `yarn install`
- Build command: `yarn build`
- Output directory: `dist`

The repository-root `vercel.json` rewrites client-side routes to `/index.html`.

## Before launch
1. Run a clean dependency install and production build.
2. Run lint and resolve relevant findings.
3. Complete the manual checks in `QA_REPORT.md`.
4. Test route refreshes, mobile layout, browser storage, backup/restore, and PWA behavior.
5. State clearly that data is stored per browser and does not sync across devices.