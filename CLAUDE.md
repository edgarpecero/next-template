# CLAUDE.md

Frontend created from `next-template`. How every frontend is created:
[docs/how-to/how-to-create-fe-project.md](docs/how-to/how-to-create-fe-project.md).

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components), React 19
- MUI 9 + Emotion (`@mui/material-nextjs` for the App Router)
- zod for API contracts
- ESLint 10 (flat config) with Prettier as a rule
- Node 26 (`.nvmrc`), npm (never pnpm)
- Before writing Next.js code, read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`)

## Commands

- `npm run dev`: port in `package.json` (registry in the how-to)
- `npm run build`: ESLint first; a lint error breaks the build
- `npm run lint` / `npm run lint:fix`
- `npm run format`: Prettier

## Structure

| Folder | What goes there |
| --- | --- |
| `src/app` | Routes (App Router) |
| `src/appConfig` | App-wide constants and the module registry (`modules.ts`) |
| `src/business` | Business rules, generic for every client; client specifics live in data |
| `src/components/ui` | Generic primitives; they never mention a module |
| `src/components/layout` | Layout building blocks |
| `src/components/pages` | Page-level components per module |
| `src/context` | Providers and contexts (`<Name>/<Name>.tsx`) |
| `src/helpers` | Generic utilities |
| `src/hooks` | Hooks (`useX.ts`) |
| `src/services` | Calls to the backend with `fetch` (`xService.ts`) and Server Actions (`xActions.ts`) |
| `src/styles` | MUI themes |
| `src/types` | Types + zod schemas per domain (`types/<domain>/<domain>.ts`, type = `z.infer`) |
| `src/proxy.ts` | Only when the app intercepts requests (auth, one domain per client) |
| `docs/` | Project docs; the only docs folder |

## Conventions

- Components: `ui/` and `layout/` use one PascalCase folder per component (`ui/Card/Card.tsx`);
  `pages/` uses a different system, one folder per entity with all its files
  (`pages/<module>/<entity>/<Entity>Form.tsx`, see "Pages").
- No `index.ts` barrels: each file is named after what it holds and imported by its own path
  (`@/components/ui/Primitives/Primitives`). `index.ts` only when a tool requires an entry point.
- Every non-`.tsx` file opens with an index comment: numbered sections, one line under each title
  saying what belongs there, then `name -> what` per member (schema files also list their props as
  required / optional / with default). The body repeats each section as a `// ═══ N Title ═══`
  banner. Example: [Theme.ts](src/styles/Theme.ts).
- Order inside a file: types first, constants at the end.
  - React component (`.tsx`): types → the component → its constants at the bottom (`sx`, labels,
    maps). A constant used by 2+ files goes to a helpers file.
  - Any other file: Types → Internal helpers → Public functions → Constants → Schemas → Styles →
    Mocks → Exports, only the sections it needs; a file with several topics gives each topic its
    own section in that order.
  - A constant that another constant reads while the module loads goes above it (JS can't read a
    `const` before its line): labels above the schema that defaults to them, tokens above the `sx`
    built from them.
- Imports with the `@/` alias.
- One JSX prop per line when there are 2+ (Prettier `singleAttributePerLine`).
- Lines of 100 characters max; split long expressions into named variables.
- Layouts with 2+ children use MUI `Grid` (`size` prop); `Box` only wraps a single child.
- MUI only through `src/components/ui` (ESLint `no-restricted-imports`): building blocks are re-exported
  as they are (`ui/Primitives`); a real wrapper exists only when it adds behavior or design.
- Porting a wrapper from qbiko_next (MUI 6): `Grid` with `size` (no `Grid2`), `sx` (no system
  props), `slotProps` (no `InputProps`, `inputProps`, `PaperProps`), `nativeButton={false}` on a
  Button that renders a Next `Link`. Before porting, read the installed package's `.d.ts` and its
  migration guide (MUI 9, MUI X 9): props and value types change between majors. Pickers use the
  dayjs adapter (value `Dayjs | null`) and keep qbiko's date contract: ISO of local midnight out,
  `yyyy-MM-dd` from the backend in. DataGrid only through `ui/DataTable`, which re-exports the grid
  types.
- Server Components by default; `'use client'` only on interactive pieces (forms, grids, clocks).
- Styles live in the theme (`styleOverrides.root.variants`); `sx` only for layout spacing.
- Backend JSON is parsed with zod in `src/services`; components receive typed data.
- Data-driven first, as much as possible: whatever repeats or varies (lists, options, labels,
  variants, steps) is a config map + one base component that renders it (like qbiko_next
  `BaseChip`); behavior is picked from a lookup map, not from if / switch chains.
- SOLID: one job per component or function (S); a new case is a new config entry, not an edit to
  the component (O); variants share one props contract (L); small props, no catch-all objects (I);
  components get data and callbacks through props, they don't call services (D).
- Comments in English, one line; the index comment at the top of a file is the only multi-line one.
- TypeScript strict.
- A new dependency is named explicitly; a new pattern is flagged «Nuevo» / «Reemplaza» with its why.

## Pages

- Default for CRUD pages; a project may change it and writes its version under "Project".
- Container/Presentational, one container per use case: `page.tsx` → `<Entity>PageContainer` →
  `Create<Entity>Container` / `Update<Entity>Container` → `<Entity>Form`. Both containers take
  their shared inputs and default values from `<entity>Helpers.ts`.
- `page.tsx` is a Server Component: awaits `params`, fetches through `src/services`, calls
  `notFound()` on a 404 and passes the data down. Containers never fetch.
- `<Entity>PageContainer` picks the container from a `Record<PageMode, Container>` map, never an
  `if`. `PageMode` lists only modes that have a screen (`CREATE`, `UPDATE`).
- Each container (`'use client'`) builds its own complete `FormConfig`: `schema`, `inputs`,
  `defaultValues`, `action`. Two containers may render the same form and share pieces from
  `<entity>Helpers.ts`; they never share the `FormConfig` itself.
- `<Entity>Form` is presentational: renders the config it gets; never reads the mode or fetches.
- `<entity>Helpers.ts` holds pure data shared by 2+ files (inputs, default values): no JSX, no
  hooks.
- Lists: `page.tsx` → `<Entity>TableContainer` (columns, rows, row actions) → `<Entity>Table`.
- Required fields come from the zod schema; there is no separate `requiredInputs` list.
- Mutations: `action` is a Server Action in `src/services/<domain>Actions.ts`; on success it calls
  `revalidatePath` or redirects. TanStack Query only for browser cache (polling, inline edits).
- Loading, errors and 404 live in the route files `loading.tsx`, `error.tsx`, `not-found.tsx`.
- Folders mirror: `src/app/(protected)/<route>/` ↔ `src/components/pages/<module>/<entity>/`.
- Every module has one entry in `src/appConfig/modules.ts` (`path`, `label`, `icon`); the menu
  reads it.
- Form inputs are data (`{ name, label, inputType, ... }[]`) rendered through a registry
  `Record<InputType, Component>` in `ui/`: one entry per type, no chain of `inputType === X`.
- `InputType` holds only the types in use. A module-specific input (an entity autocomplete) lives
  in its module and enters as `custom`, never as a new `InputType` in `ui/`.
- Recipe: [how-to-add-module.md](docs/how-to/how-to-add-module.md).

## Commits

- Never add Claude attribution to a commit message.
- Never commit, push or deploy unless Edgar asks for it literally ("commit", "push", "deploy").

## Project

Rules of this project go here (what it is, its docs, its domain rules).
