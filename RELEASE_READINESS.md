# Release Readiness

## Ready

- Static Vercel-compatible Vite frontend with no required backend, authentication, secrets, or paid integrations.
- Local data model is versioned and persisted in IndexedDB under `kairos-productivity-os`.
- JSON backup and non-destructive import are available before device migration.
- PWA manifest and service worker are included in `frontend/public`.
- Responsive layout supports desktop sidebar and compact mobile navigation.

## Deploy

Use the existing Vite project configuration. Build with `cd frontend && yarn build`, then configure Vercel with `frontend` as the project root and the standard Vite output directory. All app routes should rewrite to `index.html` for direct navigation to `/tasks`, `/daily`, and the other views.

## Before launch

1. Test an install and reload with the browser offline.
2. Export a JSON backup from a real device before clearing browser storage.
3. Configure the Vercel SPA rewrite for BrowserRouter paths.
