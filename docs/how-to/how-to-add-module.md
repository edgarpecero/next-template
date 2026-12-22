# How to add a module

Adds a module to a frontend made from this template: its list page and, when it has them, its create
and update pages, all with the default page pattern of [CLAUDE.md](../../CLAUDE.md) "Pages". The
example is generic: entity `<Entity>` (`<entity>` in camelCase), domain `<domain>`, route `<route>`.
Changes to this checklist get a row in the [Change Log](#change-log).

Related: [how-to-create-fe-project.md](how-to-create-fe-project.md) (create the project first),
[CLAUDE.md](../../CLAUDE.md) "Pages" (the pattern) and "Conventions" (file rules).

---

## Step 0 — Classify the module

| Question | If yes |
| --- | --- |
| List only? | Steps 1–4 with the list routes; in step 5 only the table pieces. |
| List + create? | Add `crear/page.tsx`, `<Entity>PageContainer`, `Create<Entity>Container`, `<Entity>Form`. |
| List + create + update? | Also `[id]/page.tsx`, `[id]/not-found.tsx` and `Update<Entity>Container`. |
| The backend has no `*Response` / `*Request` for the entity yet? | Stop: the frontend mirrors the backend contract, so the backend goes first. |

## Step 1 — Types

| # | File | What to add | What it is |
| --- | --- | --- | --- |
| 1 | `src/types/<domain>/<domain>.ts` (new) | `<entity>Schema` (mirrors `<Entity>Response`) and `<entity>RequestSchema` (mirrors `<Entity>Request`); `type <Entity> = z.infer<typeof <entity>Schema>` | The contract with the backend, field by field (1:1). A field missing here is stripped by zod. |

## Step 2 — Service and actions

| # | File | What to add | What it is |
| --- | --- | --- | --- |
| 1 | `src/services/<domain>Service.ts` (new) | `get<Entity>List()` and `get<Entity>(id)`: `fetch` + `<entity>Schema.parse` | Reads, called by the pages on the server. A 404 returns `null` so the page calls `notFound()`. |
| 2 | `src/services/<domain>Actions.ts` (new) | `'use server'` + `create<Entity>(data)` and `update<Entity>(id, data)`; on success `revalidatePath` or `redirect` | Mutations as Server Actions; each one is the `action` of a container's `FormConfig`. |

## Step 3 — Module entry

| # | File | What to add | What it is |
| --- | --- | --- | --- |
| 1 | `src/appConfig/modules.ts` | `{ path: '/<route>', label: '<Label>', icon: <icon> }` | The registry the menu reads; without its entry the module isn't in the menu. |

## Step 4 — Routes

Folder `src/app/(protected)/<route>/`:

| # | File | What it is |
| --- | --- | --- |
| 1 | `page.tsx` | The list: Server Component that fetches through the service and renders `<Entity>TableContainer`. |
| 2 | `loading.tsx` | Shown while a page of the route loads. |
| 3 | `error.tsx` | `'use client'`; shown when a page of the route throws. |
| 4 | `crear/page.tsx` | Create: renders `<Entity>PageContainer` with mode `CREATE`. |
| 5 | `[id]/page.tsx` | Update: `await params`, fetches the entity, `notFound()` when it is missing, renders `<Entity>PageContainer` with mode `UPDATE` and the entity. |
| 6 | `[id]/not-found.tsx` | Shown by `notFound()` when the id doesn't exist. |

## Step 5 — Components

Folder `src/components/pages/<module>/<entity>/`, with the fixed names of CLAUDE.md "Pages":

| # | File | What to add | What it is |
| --- | --- | --- | --- |
| 1 | `<Entity>TableContainer.tsx` | Columns, rows and row actions | Builds the table config the list page renders. |
| 2 | `<Entity>Table.tsx` | Renders that config through `ui/DataTable` | Presentational: never fetches. |
| 3 | `<Entity>PageContainer.tsx` | `Record<PageMode, Container>`: `CREATE` → `Create<Entity>Container`, `UPDATE` → `Update<Entity>Container` | Picks the container by mode from the map, never with an `if`. |
| 4 | `Create<Entity>Container.tsx` | `'use client'`; its `FormConfig`: `schema`, `inputs`, `defaultValues`, `action: create<Entity>` | The create use case, complete on its own. |
| 5 | `Update<Entity>Container.tsx` | `'use client'`; its `FormConfig` with the entity as `defaultValues` and `action: update<Entity>` | The update use case; it never shares its config with create. |
| 6 | `<Entity>Form.tsx` | Renders the `FormConfig` it gets; inputs through the input registry of `ui/` | Presentational: never reads the mode, never fetches. |
| 7 | `<entity>Helpers.ts` | Inputs and default values used by 2+ files | Pure data: no JSX, no hooks; opens with its index comment. |

A module-specific input (an entity autocomplete) lives in this folder and enters the inputs as
`custom`, never as a new `InputType` in `ui/`.

---

## Traps

- **zod strips fields missing from the schema**: the form looks fine but the field never reaches the
  backend. Every submit sends the full payload, untouched fields included.
- **`params` is a Promise**: `await params` before reading `id`; without it `id` is `undefined`.
- **A `'use server'` file exports only async functions**: its schemas and constants live in
  `src/types` or a helpers file.
- **Every Server Action is a public endpoint**: anyone can call it with any payload; it parses the
  data with its zod schema before calling the backend.
- **Directive first**: in a `'use server'` or `'use client'` file the directive is the first line
  and the index comment goes right after it.

## Reference

### Page tree

| Route | Renders |
| --- | --- |
| `/<route>` | `page.tsx` → `<Entity>TableContainer` → `<Entity>Table` |
| `/<route>/crear` | `page.tsx` → `<Entity>PageContainer` (`CREATE`) → `Create<Entity>Container` → `<Entity>Form` |
| `/<route>/<id>` | `page.tsx` → `<Entity>PageContainer` (`UPDATE`) → `Update<Entity>Container` → `<Entity>Form` |

### Porting from qbiko_next (read for shape, don't copy)

| What | Where in qbiko_next |
| --- | --- |
| Small canonical example | `src/components/pages/discounts/details/`: `DiscountPageContainer.tsx`, `CreateDiscountContainer.tsx`, `UpdateDiscountContainer.tsx`, `DiscountForm.tsx` |
| Complex example | `src/components/pages/orders/details/OrderPageContainer.tsx` → `OrderForm/UpdateOrderContainer.tsx`, `OrderForm/steps/CreateOrderStep.tsx` → `OrderForm/OrderForm2.tsx` + `src/components/pages/orders/ordersHelpers.ts` |
| `FormConfig` today | `src/components/layout/FormLayout2/types.ts` |
| Inputs, dates | `src/components/ui/GridInputs/GridInputs.tsx`, `src/components/ui/ControlledInputs/ControlledDatePicker.tsx` |
| Recipes | `docs/how-to-create-details-page-component.md`, `docs/how-to-implement-entity-crud.md` |

Don't carry over: numbered names (`FormLayout2`) and `useState` per input, plus everything
CLAUDE.md already rules out (the porting line in "Conventions" and "Pages").

## Change Log

| Date | Change |
| --- | --- |
| 2026-12-22 | Version 1: types, service + actions, module entry, routes, components of the page pattern. |
