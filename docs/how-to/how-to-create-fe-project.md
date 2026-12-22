# How to create a new FE project

Every frontend starts from the `next-template` repo, so all projects share the same
versions, lint, format and folders. Never build a new setup by hand.

Related: [qbiko_next](https://github.com/edgarpecero/qbiko_next) (older setup: Next 15, MUI 6,
strict off), [nexum-lab-raffles](https://github.com/edgarpecero/nexum-lab-raffles) (same setup as
this template; the template was extracted from it).

---

## Step 0 — Classify the project

| Question | If yes |
| --- | --- |
| One domain per client (multi-tenant)? | Add `src/proxy.ts` that maps the host to the route (Vercel Platforms pattern). |
| Login? | Add `src/proxy.ts` with the session guard. |
| Forms? | Add `react-hook-form` + `@hookform/resolvers` (step 5). |
| Data fetched from the browser? | Add TanStack Query (step 5). |
| CRUD pages? | Follow [how-to-add-module.md](how-to-add-module.md). |

## Step 1 — Create the repo (GitHub, SUPER_ADMIN)

`next-template` → **Use this template** → **Create a new repository**.

| Field | Value | What it is |
| --- | --- | --- |
| Owner | the account of `qbiko_next` | All projects live in one account, so Vercel sees them all. |
| Repository name | `nexum-lab-<product>` | Company prefix first, English, kebab-case. |
| Description | one line in English | Shown in GitHub and Vercel. |
| Visibility | Private | Client code is never public. |
| Include all branches | Off | `master` is the only starting point. |

## Step 2 — Create the Vercel project (SUPER_ADMIN)

Vercel → team of `qbiko_next` → **Create New** → **Project** → **Import Git Repository**.

| Field | Value | What it is |
| --- | --- | --- |
| Import | the new repo | Missing from the list: **Configure GitHub App** → Repository access → add the repo → Save. |
| Project Name | same as the repo | One name everywhere. |
| Framework Preset | Next.js | Vercel builds with `next build`. |
| Root Directory | `./` | The app lives at the repo root. |
| Environment Variables | none | Added when the backend endpoints exist. |

The first deploy is green: the template already builds.

## Step 3 — Run it locally

1. **Clone** into `D:\Dev\nexum-lab\<repo>`.
2. **Node**: `nvm use` reads `.nvmrc` (Node 26, the same major as Vercel).
3. **Install**: `npm ci` (never pnpm).
4. **Run**: `npm run dev`.

## Step 4 — Make it yours

| # | File | What to change |
| --- | --- | --- |
| 1 | `package.json` | `name` = repo name; `dev` port = next free port in the registry (Reference). |
| 2 | `src/app/layout.tsx` | `metadata` title and description; fonts of the product. |
| 3 | `src/styles/Theme.ts` | Brand colors of the product. |
| 4 | `src/app/page.tsx` | Replace the placeholder. |
| 5 | `README.md`, `CLAUDE.md` | Project name; its own rules under "Project". |
| 6 | This doc, in the template | Add the project and its port to the registry. |

## Step 5 — Add dependencies only when needed

| Need | Package | What it is |
| --- | --- | --- |
| Forms | `react-hook-form`, `@hookform/resolvers` | Forms validated with the same zod schemas. |
| Browser data | `@tanstack/react-query` | Server data fetched from Client Components, with cache. |
| Dates | `dayjs` | The only date library; MUI X pickers have a dayjs adapter. |
| Tables | `@mui/x-data-grid` | Only through `ui/DataTable`, which re-exports the grid types. |
| Date inputs | `@mui/x-date-pickers` | With the dayjs adapter; the value is a `Dayjs` or `null`. |
| UI state | `zustand` | Small global stores without context boilerplate. |
| Long lists | `@tanstack/react-virtual` | Renders only the visible rows of thousands of items. |
| Icons | `@mui/icons-material` | Same version as `@mui/material`. |

Any other dependency is named in the PR with its why.

## Step 6 — When the standard changes

A template is a copy at creation time: changing it does not touch existing projects.

1. **Change the template** and add a row to the Change Log below.
2. **Apply the same change by hand** in each existing project (`nexum-lab-raffles`, …).
3. **At the 3rd frontend**, move the ESLint and Prettier config to a shared package so one change
   reaches every project.

## Traps

- **`next lint` no longer exists** and `next build` no longer lints: the `build` script is
  `eslint && next build`.
- **`.eslintrc.json` is ignored** by ESLint 9+ when `eslint.config.mjs` exists: rules go only in the
  flat config.
- **Cache Components is on**: there is no `export const revalidate`; cache a data function with
  `'use cache'` + `cacheLife`.
- **`middleware.ts` is now `proxy.ts`**, Node runtime only.
- **Request APIs are async only**: `await params`, `await searchParams`, `await headers()`,
  `await cookies()`.
- **MUI 9** removed the variant + color classes (`containedSecondary`): use
  `styleOverrides.root.variants`. `GridLegacy` is gone: use `Grid` with `size`. System props on
  `Box`, `Stack` and `Typography` are gone: use `sx`.
- **`AGENTS.md`** is rewritten by `next dev`; keep it committed.
- **MUI only through `src/components/ui`**: ESLint rejects `@mui/material`, `@mui/x-data-grid` and
  `@mui/x-date-pickers` anywhere else (theme and providers excepted). Copying a qbiko_next wrapper
  (MUI 6) needs the port checklist in `CLAUDE.md`.
- **No `index.ts` barrels**: import the file itself (`@/components/ui/Primitives/Primitives`);
  qbiko_next still uses barrels, don't copy that.
- **Constants at the end, but JS reads top to bottom**: a constant another constant uses while the
  module loads goes above it (labels above the schema that defaults to them).
- **`.github/modernize/`** can appear on Windows (VS Code Copilot extension): git and ESLint ignore it.

## Reference

### Base versions (2026-12)

| Package | Version |
| --- | --- |
| next | 16.5.1 |
| react, react-dom | 19.3.1 |
| @mui/material, @mui/material-nextjs | 9.6.0 |
| zod | 4.6.7 |
| eslint | 10 |
| prettier | 3.10 |
| typescript | 5 |
| Node | 26 (LTS) |

### Dev port registry

| Project | Port |
| --- | --- |
| qbiko_next | 2204 |
| nexum-lab-raffles | 2205 |
| next project | 2206 |

### Structure and conventions

In [CLAUDE.md](../../CLAUDE.md): one table of folders and the coding conventions. File rules: no
barrels, an index comment on top of every non-`.tsx` file, types first and constants at the end.

## Change Log

| Date | Change |
| --- | --- |
| 2026-12-22 | Page pattern (Container/Presentational, a default per project), input registry, porting by installed types, MUI X packages in step 5, [how-to-add-module.md](how-to-add-module.md). |
| 2026-12-22 | Conventions: data-driven first as much as possible; SOLID for components and functions. |
| 2026-12-22 | File rules from nexum-lab-raffles: no `index.ts` barrels (`ui/Primitives/Primitives.ts`), index comment in every non-tsx file, types first / constants at the end. |
| 2026-12-15 | Conventions: Server Components by default, styles in the theme, zod in services, config-driven presets. |
| 2026-12-15 | MUI only through `src/components/ui`: ESLint `no-restricted-imports` + `ui/Primitives` re-exports. |
| 2026-12-15 | Template created: Next 16.5, MUI 9.6, ESLint + Prettier, qbiko_next folders with a generic `business`, root `docs`, strict TS, `.nvmrc`, VS Code settings. |
