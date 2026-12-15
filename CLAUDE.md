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
| `src/appConfig` | App-wide constants |
| `src/business` | Business rules, generic for every client; client specifics live in data |
| `src/components/ui` | Generic primitives; they never mention a module |
| `src/components/layout` | Layout building blocks |
| `src/components/pages` | Page-level components per module |
| `src/context` | Providers and contexts (`<Name>/<Name>.tsx`) |
| `src/helpers` | Generic utilities |
| `src/hooks` | Hooks (`useX.ts`) |
| `src/services` | Calls to the backend with `fetch` (`xService.ts`) |
| `src/styles` | MUI themes |
| `src/types` | Types + zod schemas per domain (`types/<domain>/index.ts`, type = `z.infer`) |
| `src/proxy.ts` | Only when the app intercepts requests (auth, one domain per client) |
| `docs/` | Project docs; the only docs folder |

## Conventions

- Components: PascalCase folder and file, `index.ts` barrel per folder.
- Imports with the `@/` alias.
- One JSX prop per line when there are 2+ (Prettier `singleAttributePerLine`).
- Lines of 100 characters max; split long expressions into named variables.
- Layouts with 2+ children use MUI `Grid` (`size` prop); `Box` only wraps a single child.
- Comments in English, one line.
- TypeScript strict.
- A new dependency is named explicitly; a new pattern is flagged «Nuevo» / «Reemplaza» with its why.

## Commits

- Never add Claude attribution to a commit message.
- Never commit, push or deploy unless Edgar asks for it literally ("commit", "push", "deploy").

## Project

Rules of this project go here (what it is, its docs, its domain rules).
