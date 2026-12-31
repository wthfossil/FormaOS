# Forma

Forma is a local-first personal productivity app for tasks, planning, time tracking, focus sessions, distraction capture, and weekly reflection.

## Features
- Dashboard, task list, and Eisenhower matrix
- Daily time blocks and weekly outcomes
- Live and manual time tracking
- Distraction log and weekly review
- JSON backup/restore and CSV exports
- Dark/light themes, responsive navigation, and PWA shell

## Stack
React 19, TypeScript, Vite, Tailwind CSS 4, React Router, and IndexedDB.

The app is client-only and does not currently require a backend, API key, or environment variable. Data stays in the browser where it was created. It does not sync between devices.

## Run locally
```bash
cd frontend
yarn install
yarn dev
```

Build with `yarn build`. Output: `frontend/dist`.

## Deploy to Vercel
| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | `frontend` |
| Install Command | `yarn install` |
| Build Command | `yarn build` |
| Output Directory | `dist` |

`frontend/vercel.json` rewrites client-side routes to `index.html`. No environment variables are required.

Export a JSON backup before clearing browser data or moving to another device.

## Checks
From `frontend/`: `yarn typecheck`, `yarn lint`, and `yarn build`.