# QA status

This is a code-level review, not a claim that a production build or browser test suite was executed.

## Static review findings
- The frontend is a client-only Vite/React app; the FastAPI/MongoDB scaffold is not used by it.
- UI imports referenced `@/components/ui`, but the checked-in directory is `src/component/ui`. Imports and shadcn aliases were corrected.
- Product identifiers and export filenames were updated to Forma.
- Calendar date keys now use local calendar dates rather than UTC ISO slicing.
- Vercel SPA rewrites are included for direct navigation to client-side routes.

## Manual verification required
- Run `yarn install` and `yarn build` from `frontend/`.
- Run `yarn lint` and review remaining findings.
- Test task CRUD, daily blocks, weekly outcomes, timers, focus mode, distractions, weekly review, backup/restore, and themes.
- Test mobile navigation and refresh each client-side route.
- Verify IndexedDB persistence and service-worker offline behavior in a browser.