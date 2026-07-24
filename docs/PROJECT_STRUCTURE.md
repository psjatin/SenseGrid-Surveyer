# SenseGrid — Project Structure & Architecture

**The single source of truth for how this repository is organized and how to work inside it without breaking the architecture.**

If you are a new engineer: read this once, top to bottom. It tells you where every kind of code belongs, who is allowed to import whom, and the rules that keep this a platform we never have to rewrite. When in doubt, this document wins; if reality and this document disagree, that is a bug in one of them — raise it.

> **Architecture is frozen.** The foundation (monorepo layout, `@sensegrid/ui`, tokens, the app shell, auth) is production-ready and signed off. You **add features on top** of it. You do **not** redesign it, replace its abstractions, or move folders. If you believe an architectural change is genuinely required: **stop, write down the specific need and options, and get approval first.** Never make a unilateral architectural decision.

---

## 1. Folder structure

```
sensegrid-od-surveyer/
├── apps/                     # Deployable applications (the only things that ship)
│   ├── dashboard/            # Supervisor console — Next.js 15 (App Router)
│   ├── backend/              # API — NestJS 11
│   └── surveyor-app/         # Field data-collection app — Expo / React Native
│
├── packages/                 # Shared libraries (never deployed on their own)
│   ├── ui/                   # @sensegrid/ui   — design system (domain-agnostic React)
│   ├── domain/               # @sensegrid/domain — domain models, ids, roles
│   ├── contracts/            # @sensegrid/contracts — zod wire-format contracts
│   ├── shared/               # @sensegrid/shared — framework-agnostic pure utilities
│   └── config/               # @sensegrid/config — shared build/lint/format/design config
│
├── supabase/                 # Local Supabase project: config.toml, migrations/, seed.sql
├── docs/                     # Architecture & process docs (you are here)
├── .github/                  # CI workflows
│
├── package.json              # Root workspace scripts (turbo run …)
├── pnpm-workspace.yaml       # Declares apps/* and packages/* as the workspace
├── turbo.json                # Turborepo task graph (build/lint/test/typecheck/dev)
├── tsconfig.base.json        # Base TS compiler options every package extends
├── DEVELOPMENT_SETUP.md      # Clone-to-running guide (~10 min)
└── .nvmrc / .npmrc           # Node 20.11.0 pin; pnpm workspace behavior
```

| Folder | What it is |
|---|---|
| `apps/` | The three runnable products. Apps compose the packages; **nothing imports an app**. |
| `packages/` | Reusable libraries shared across apps. This is where code goes to be reused. |
| `supabase/` | Local Supabase config and database migrations/seed. Source of truth for schema. |
| `docs/` | Architecture, structure, and workflow documentation. |
| `.github/` | Continuous integration (lint, typecheck, test on every push). |

### Inside an app (dashboard shown — the reference layout)

```
apps/dashboard/src/
├── app/                      # Next.js App Router: routes, layouts, route groups
│   ├── (console)/            # Authenticated console (route group → no URL segment)
│   │   └── layout.tsx        # Resolves the user, renders <ConsoleShell>
│   ├── login/                # Public sign-in route
│   ├── layout.tsx            # Root layout (fonts, tokens.css, globals)
│   │   └── page.tsx          # "/"  Dashboard home (composes features/dashboard)
├── components/               # App-specific presentational components
│   ├── layout/               # ConsoleShell, sidebar content, nav registry, breadcrumbs
│   └── brand/                # BrandMark
├── features/                 # Business-capability modules (one folder per capability)
│   ├── auth/                 # Sign-in form, sign-out
│   ├── navigation/           # buildBreadcrumbs() — URL → breadcrumb trail
│   └── search/               # ⌘K command palette (typed SearchSource)
└── lib/                      # App plumbing: env, auth helpers, supabase clients, utils
```

> `components/` holds app-specific **presentation**; `features/` holds app-specific **capabilities** (UI + logic + data access for one business concern). Truly generic, domain-free UI does **not** live here — it belongs in `@sensegrid/ui`.

---

## 2. The packages

Every package is `private`, versioned `0.0.0`, and consumed inside the workspace via `workspace:*`. `@sensegrid/ui` is consumed as **TypeScript source** (not a bundle) via Next's `transpilePackages`; the others build to `dist/` with `tsup`.

### `@sensegrid/ui` — the design system
Domain-agnostic React primitives, design tokens, and the Tailwind preset. **Nothing in here knows what a survey, project, or surveyor is** — that is exactly what makes it reusable across the console and any future SenseGrid surface.
- **Contains:** primitives (`Button`, `Input`, `Card`, `Badge`, `StatusDot`, `Avatar`, `Progress`, `StatCard`, `Tabs`, `Switch`, `Dialog`, `Breadcrumb`, …), the app shell (`AppShell`, `Sidebar`, `SidebarDrawer`, `Topbar`), the `Tone` vocabulary, and `tokens.css` (the single source of truth for color/radius/shadow).
- **Rule:** a hex literal outside `tokens.css` is a bug. New visual styles are added as component **variants**, never as one-off `className` overrides at call sites.
- **Must not:** import domain/contracts/shared, `next/*`, or any app code; contain business logic or an icon-library dependency.

### `@sensegrid/domain` — the domain model
Branded identifiers, roles, and base entity types shared by the dashboard, backend, and surveyor app. The canonical vocabulary of the business.
- **Contains:** `ids` (branded ID types), `roles`, `entity` base types. Survey/Project/Response entities land here as features arrive.
- **May import:** `@sensegrid/contracts`, `@sensegrid/shared`.
- **Must not:** import `ui`, any app, or any framework (React, Nest, Next).

### `@sensegrid/contracts` — the wire format
Zod schemas and the types inferred from them — the shared contract between the dashboard, backend, and surveyor app. One definition of a request/response shape, validated at the boundary, with no codegen bridge.
- **Contains:** `primitives`, `api-error`, `health`; per-feature request/response schemas land here.
- **May import:** nothing else in the workspace (leaf). Depends on `zod`.
- **Must not:** import `domain`, `ui`, apps, or any framework.

### `@sensegrid/shared` — pure utilities
Framework-agnostic TypeScript helpers usable anywhere (browser, Node, React Native).
- **Contains:** `Result` type, type guards. Small, dependency-light, pure.
- **May import:** nothing else in the workspace (leaf).
- **Must not:** import `domain`, `contracts`, `ui`, apps, or any framework.

### `@sensegrid/config` — shared configuration
The tooling layer every package extends: ESLint (`base`/`react`/`next`), Prettier, the Tailwind **preset** (which reads `ui`'s tokens), and `tsconfig` presets (`library`/`react-library`/`nextjs`/`nestjs`).
- Consumed as a **dev dependency** everywhere. It sits outside the runtime graph.
- **Must not:** contain runtime application code.

---

## 3. The applications

### Dashboard — `apps/dashboard` (`@sensegrid/dashboard`)
The supervisor/owner console. **Next.js 15 App Router, React 19, TypeScript strict.** Runs on **http://localhost:3000**.
- Server Components by default; Client Components only where interaction requires it.
- Auth is **Supabase**, enforced in `middleware.ts` (every route) and re-checked where data is read (`lib/auth.ts`).
- Data fetching (Phase 7) will use **React Query** over typed data-access functions.
- Consumes `ui`, `domain`, `contracts`, `shared`.

### Backend — `apps/backend` (`@sensegrid/backend`)
The API. **NestJS 11.** Runs on **http://localhost:3333**; OpenAPI at `/api/docs`, global `api` prefix, `ValidationPipe` on.
- Shares the same **zod contracts** with the frontends instead of a generated client.
- Consumes `contracts` (and `domain` as server-side entities land).

### Surveyor App — `apps/surveyor-app` (`@sensegrid/surveyor-app`)
The field data-collection app for surveyors. **Expo / React Native**, `expo-router`.
- Its own native UI (it does **not** consume `@sensegrid/ui`, which is a web/DOM design system).
- Supabase session tokens stored in the device **keystore** (`expo-secure-store`), never AsyncStorage.
- Consumes `domain`, `contracts`, `shared`.

---

## 4. Dependency direction (who may import whom)

Dependencies point **downward only**. Apps depend on packages; packages depend on lower packages; **nothing lower ever imports something higher, and no package ever imports an app.**

```
        apps/dashboard        apps/surveyor-app        apps/backend
        │  │   │   │           │   │    │                   │
        │  │   │   └───────────┤   │    │                   │
        ▼  ▼   ▼               ▼   ▼    ▼                   ▼
       ui domain contracts   domain contracts shared     contracts
              │      ▲   ▲       │       ▲                   ▲
              │      │   │       │       │                   │
              └──────┘   └───────┴───────┘                   │
              domain → contracts, shared ─────────────────────┘

Leaves (import no other workspace package): ui · contracts · shared
Mid:  domain → { contracts, shared }
Top:  apps → { ui?, domain?, contracts, shared? }   (ui = dashboard only)

config = universal DEV tooling (eslint/tsconfig/tailwind/prettier); outside the runtime graph.
```

**Hard rules:**
- ✅ `apps → packages`. Never `packages → apps`.
- ✅ `domain → contracts, shared`. Never `contracts/shared → domain`.
- ✅ `ui` is **domain-free** — it must never import `domain`, `contracts`, `shared`, or an app. This is what lets a second product reuse it.
- ✅ No import cycles, ever.
- The dashboard maps its domain to the design system (e.g. `projectStatus → Tone`) with a small app-level function — that indirection is deliberate and stays in the app.

---

## 5. Coding rules — where things belong

| Kind of code | Belongs in | Never in |
|---|---|---|
| **Reusable, domain-agnostic UI** (buttons, cards, shell, tokens) | `packages/ui` | apps, `features/` |
| **App-specific presentation** (breadcrumbs wrapper, brand mark) | `apps/*/components` | `packages/ui` |
| **Business capability** (UI + logic + data for one concern) | `apps/dashboard/features/<capability>` | `packages/ui`, `components/` |
| **Domain models & rules** (entities, ids, roles, invariants) | `packages/domain` | `ui`, app components |
| **API/wire types & schemas** (request/response shapes) | `packages/contracts` (zod) | ad-hoc `interface`s in components |
| **API calls / data access** | a typed data-access function inside the relevant `features/<x>/` (React Query on top), consuming `contracts` | inline `fetch()` in a component |
| **Validation** | zod: **wire** validation in `contracts`; **form/env** validation local to the app (`features/*`, `lib/env.ts`) | trusting unvalidated input |
| **Pure helpers** (no framework) | `packages/shared` | copy-pasted into each app |
| **Design tokens / colors** | `packages/ui/src/styles/tokens.css` | hardcoded hex/px anywhere else |
| **Routes/nav** | the single nav registry (`components/layout/nav-items.ts`); breadcrumbs derive from it | hardcoded page titles in components |

**The data-access seam.** Features depend on a typed **source interface**, not on where data comes from. The command palette's `SearchSource` is the reference pattern: the UI reads results through the interface, and swapping mock/fixtures for the API is a one-file change. Follow this everywhere — no component calls an API directly.

---

## 6. Future modules (and where each lands)

As business features arrive, they follow the same shape every time — **no new architecture**:

- Wire types → `packages/contracts` (zod request/response schemas).
- Durable domain concepts → `packages/domain` (entities, ids).
- Dashboard capability → `apps/dashboard/features/<module>/` (components + typed data access).
- Server endpoints → a NestJS module in `apps/backend`, validating with the same contracts.

| Module | Dashboard | Contracts | Domain | Backend |
|---|---|---|---|---|
| **Projects** | `features/projects/` | project schemas | `Project`, `ProjectId` | projects module |
| **Survey Definitions** | `features/survey-definitions/` | definition schemas | `SurveyDefinition` | definitions module |
| **Assignments** | `features/assignments/` | assignment schemas | `Assignment` | assignments module |
| **Responses** | `features/responses/` | response schemas | `Response`, `ResponseId` | responses/ingest module |
| **Reports** | `features/reports/` | report/export schemas | report view models | reports/export module |
| **Analytics** | `features/analytics/` | metric schemas | — (derived) | analytics/query module |
| **Template Parser** (Excel import) | `features/imports/` | import row schemas | — | parser/validation module |

Charts/analytics UI must go through the design system's chart primitives and tokens (no bespoke colors).

---

## 7. Repository principles

1. **No duplicate code.** If two places need it, it moves down into a package. One `Button`, one token set, one contract per shape.
2. **No business logic inside UI.** `@sensegrid/ui` is domain-free; business rules live in `domain`/`features`.
3. **No hardcoded APIs.** All access goes through typed data-access functions behind a source interface; base URLs come from env.
4. **No hardcoded routes or page titles.** Routes come from the nav registry; breadcrumbs are derived; titles are never inlined in components.
5. **No generated HTML / no design-tool artifacts.** The Claude-Design export is a *reference*. We reuse its structure, translate its raw classes to **semantic tokens**, and never ship its scaffold, mock data, or raw class vocabulary.
6. **Component-first architecture.** Build from small, tested, composable primitives upward. A page is a composition of primitives + feature components, not a monolith.
7. **Typed end to end.** No `any`. Domain and wire types are shared, not re-declared per app.
8. **Tokens are the only source of color/spacing.** Change the token, never the call site.

---

## 8. Development workflow

Every change follows the same pipeline. It is small on purpose — the point is repeatability.

```
Feature  →  Implementation  →  Tests  →  Typecheck  →  Review  →  Commit  →  Architecture Audit  →  Merge
```

1. **Feature** — start from an approved scope. Confirm it composes on existing abstractions; if it seems to need an architectural change, **stop and ask** (see the frozen-architecture rule at the top).
2. **Implementation** — put each piece where §5 says it belongs. Branch off `main`; never commit straight to it.
3. **Tests** — colocated `*.test.ts(x)` (Vitest; Jest for the Expo app). New primitives get a test and a Storybook story.
4. **Typecheck** — `pnpm typecheck` (strict, no `any`).
5. **Review** — self-review the diff for reuse, duplication, and altitude before requesting review. Run `pnpm lint`.
6. **Commit** — Conventional Commits (`feat(ui): …`, `fix(dashboard): …`), one logical change per commit, green at every commit.
7. **Architecture Audit** — verify the change respects §4 (dependency direction) and §7 (principles): no new duplication, no domain leakage into `ui`, no hardcoded routes/colors/APIs, no cross-layer import.
8. **Merge** — only when CI (lint + typecheck + test) is green and the audit passes.

### Commands (run from the repo root)

```bash
pnpm install                                   # install the whole workspace
pnpm build                                     # build shared packages (dist/)
pnpm dev                                       # run everything (turbo) — usually filter instead:
pnpm --filter @sensegrid/dashboard dev         # dashboard  → http://localhost:3000
pnpm --filter @sensegrid/backend   dev         # backend    → http://localhost:3333 (/api/docs)
pnpm --filter @sensegrid/surveyor-app dev      # surveyor app (Expo)
pnpm --filter @sensegrid/ui storybook          # design system → http://localhost:6006

pnpm typecheck        # tsc --noEmit across the workspace
pnpm lint             # eslint across the workspace
pnpm test             # vitest / jest across the workspace
```

Turborepo runs these across packages in dependency order and caches results, so a scoped change only re-runs what it affects.

---

### Where to start reading the code
- The shell: `apps/dashboard/src/components/layout/console-shell.tsx`
- A feature module (reference pattern): `apps/dashboard/src/features/search/`
- The design system entry: `packages/ui/src/index.ts`
- The tokens: `packages/ui/src/styles/tokens.css`

Keep this document current: when a decision changes how the repo is organized, update the relevant section **in the same PR**. This file is only a source of truth if it stays true.
