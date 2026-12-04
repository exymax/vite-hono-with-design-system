# App guide

This app is a pnpm workspace with a separate frontend and backend.

```
frontend/                  Vite + React single-page app (static files, served from /)
backend/                   Hono API, every route under /api
shared/                    types used by both (optional: rename or delete it freely)
packages/design-system/    the design system: components, tokens, fonts and docs (@major/design-system)
```

`pnpm dev` runs both: Vite on `$PORT`, the backend on 3002. Vite proxies `/api/*` to the backend, so the app behaves like production, where `/api/*` goes to the backend and every other path goes to the frontend.

## Frontend (`frontend/`)

- Call the backend with relative URLs: `fetch("/api/...")`. Never hardcode a host or port.
- Never put secrets in `VITE_*` variables. They are baked into the public JS bundle. Secrets belong in the backend.
- Do not change Vite's `base`, `build.outDir` or `build.assetsDir`. The platform serves `frontend/dist` with Vite's defaults (`/`, `dist`, `assets`).
- Any path without a file extension serves `index.html`, so client-side routes and deep links work.
- `@/` resolves to `frontend/src/`. Merge class names with `cn()` from `@/lib/utils`.

## Design system (`packages/design-system/`)

The app's UI comes from the design system package, `@major/design-system`: its components, tokens and fonts.

- Import components from the package: `import { Button, Card } from "@major/design-system"`. Before designing a screen, read `packages/design-system/docs/`. Before using a component, read its `README.md` and the examples it places (`examples/*.tsx`) in `packages/design-system/src/components/<name>/`.
- Style with Tailwind CSS 4 and the system's utilities (`bg-background`, `text-muted-foreground`, `bg-card`, `border`, `text-destructive`, ...). The utilities that exist are the `@theme` blocks of `packages/design-system/tokens.css`. Never hardcode colors or use arbitrary values.
- `tokens.css` is generated from `design-system.json`: never edit it. To change a token for this app only, override its CSS variable in `frontend/src/styles.css`, below the package's import.
- A component the package lacks is added to the package, never to `frontend/`: `pnpm --filter @major/design-system component:add <shadcn name>` puts it in `src/components/<name>/` and exports it. Then write its `README.md` and `examples/` next to it, like the others: one example per file (a default-exported component), each placed in the README with `<Example src="<file name>" />` on its own line under the part it shows; the README's frontmatter names its group (`group: Inputs`).
- The package must work in Next.js apps too: every `.tsx` in `src/components/` except examples starts with `"use client"`, and the package never imports `next/*` or reads `import.meta.env`.

## Pages (`frontend/src/routes/`)

Pages are TanStack Router file routes. The preview's page picker lists the pages in this folder, so a page chosen any other way (a `pathname` check, a `switch`, another router) is invisible to the user.

- One file per URL: `index.tsx` is `/`, `about.tsx` is `/about`, `tickets/index.tsx` is `/tickets`, `tickets/$ticketId.tsx` is `/tickets/$ticketId`. `__root.tsx` is the shell around every page and renders the page in `<Outlet />`; a folder's `route.tsx` is the layout around that folder's pages.
- A route file exports `Route = createFileRoute("/tickets/$ticketId")({ component })`. The dev server keeps the path string in sync with the file name.
- Read params with `Route.useParams()`. Keep state a user should be able to link to (filters, tab, selected row) in search params: declare `validateSearch` and read with `Route.useSearch()`.
- Navigate with `<Link to="/tickets/$ticketId" params={{ ticketId }}>` or `useNavigate()` from `@tanstack/react-router`, never `<a href>`, `window.location` or `history.pushState`. Links are type-checked against the routes, so `pnpm lint` fails on a link to a page that does not exist.
- Components used by one page go next to it in a `-`-prefixed folder (`tickets/-components/`), which the router skips. Shared ones go in `src/components/`.
- `src/routeTree.gen.ts` is generated from `src/routes/` by the dev server and by `pnpm lint`. Never edit it, not even to resolve a merge conflict (run `pnpm lint` instead); commit it with your route changes.

## Backend (`backend/`)

- `src/app.ts` builds the `OpenAPIHono` app with `.basePath("/api")`. `src/index.ts` only starts the server.
- Define every route with `createRoute` and zod schemas from `@hono/zod-openapi`, in a file under `src/routes/`, and register it in `src/app.ts`. The OpenAPI document is served at `/api/openapi.json`.
- `src/app.ts` registers `contextStorage()` before every route. Code outside a handler reads the current request with `getContext()` from `hono/context-storage`, so do not pass `c` down through helpers.
- Keep `GET /api/healthz`. The platform uses it as the health check.
- Get the signed-in user with `getCurrentUser()` from `src/lib/auth.ts`. It reads the `x-major-user-jwt` request header, which may be absent locally; then it falls back to `MAJOR_JWT_TOKEN`.
- The backend is stateless. Instances restart and scale at any time, so:
  - no local disk and no in-memory state that must survive a request; store data in a database or file storage resource;
  - no timers, intervals or background jobs; use workflows for scheduled or long-running work.

## Checking your work

- Run `pnpm lint` (oxlint plus a type check of every package) to validate changes.
- Do not run `vite build` or `pnpm build` while developing. The dev server is already running and the platform builds on deploy.
