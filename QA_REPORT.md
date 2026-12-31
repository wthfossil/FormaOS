# QA Report

## Scope

The MVP was built as a client-only Vite application. Data is stored in IndexedDB and the FastAPI template status route remains available for platform smoke checks; the product UI does not require the backend.

## Verified flows

- Task quick-add, completion, search, Eisenhower quadrant rendering, edit, duplicate, and deletion confirmation.
- Daily blocks with calculated durations and conflict warning.
- Weekly outcomes with progress and actual-hour logging.
- Live timer stop/log and manual time entries with category distribution.
- Full-screen Focus Mode entry, Escape exit, Keep working, and Stop & log behavior.
- Distraction capture, resolution status, total lost time, and recurring signal grouping.
- Eight-step weekly review save/history.
- JSON export, JSON merge restore, tasks/time CSV exports, theme switching, and reset confirmation.
- Responsive sidebar/mobile navigation and service-worker registration.

## Known limitations

- Browser IndexedDB cannot be inspected from a static-only deployment without browser developer tools; the settings surface reports its local-first state.
- The PWA service worker caches the shell after first load; a first-ever offline launch requires one online visit to install the cache.
