# SenseGrid OD Surveyer

Monorepo for the SenseGrid OD Surveyer platform: a Supervisor/Owner web dashboard,
a React Native + Expo field app for surveyors, a NestJS API, and Supabase for
database, auth, and storage.

> **Status: Sprint 1 — foundation.** Everything here is infrastructure. There is
> deliberately **no business logic, no product pages, and no survey features yet.**

---

## Layout

```
apps/
  dashboard/       # Next.js 15 (App Router) — Supervisor/Owner dashboard
  backend/         # NestJS 11 API — emits the OpenAPI contract
  surveyor-app/    # React Native + Expo — field data collection (in the pnpm workspace)
packages/
  ui/              # Design system: tokens + React primitives (Storybook)
  contracts/       # Zod schemas — the wire-format source of truth
  domain/          # Shared domain model: branded ids, roles, base entity
  shared/          # Pure TS utilities (Result, guards)
  config/          # tsconfig / eslint / prettier / tailwind presets
supabase/          # Local Supabase config, migrations, seed
docs/
  design/          # Claude Design reference export + the design→production workflow
  architecture/    # Architecture decisions and dependency rules
```

## Prerequisites

| Tool         | Version  | Notes                                            |
| ------------ | -------- | ------------------------------------------------ |
| Node.js      | >= 20.11 | `.nvmrc` pins 20.11.0                            |
| pnpm         | 9.15.0   | `npm i -g pnpm@9.15.0`                           |
| Expo CLI     | latest   | Bundled via `npx expo`; runs `apps/surveyor-app` |
| Supabase CLI | latest   | Only needed for the local database stack         |
| Docker       | latest   | Required by the Supabase CLI                     |

## Getting started

```bash
pnpm install         # install the whole JS workspace
pnpm build           # build packages + apps (Turborepo, dependency-ordered)
pnpm test            # run every test suite
pnpm typecheck       # tsc --noEmit everywhere
pnpm lint            # eslint everywhere
```

Per-target development:

```bash
pnpm --filter @sensegrid/dashboard dev       # http://localhost:3000
pnpm --filter @sensegrid/backend  dev        # http://localhost:3333 (docs: /api/docs)
pnpm --filter @sensegrid/surveyor-app start  # Expo dev server (Metro)
pnpm --filter @sensegrid/ui storybook        # http://localhost:6006
```

Supabase is driven by its own toolchain — see [supabase/README.md](supabase/README.md).
The surveyor app uses Expo/Metro on top of the shared workspace.

## The dependency rule

Dependencies point **inward only**. Nothing in `packages/` may import from `apps/`.

```
config  ←  shared  ←  contracts  ←  domain
                          ↑            ↑
                          └──── ui ────┘   (ui depends on neither; it is domain-agnostic)
                                 ↑
              dashboard ─────────┘   backend ──→ contracts
```

- `packages/ui` is **domain-agnostic** — a `Button` never imports a business type.
  Domain-aware components (`ProjectCard`, `AssignmentTable`) belong in
  `apps/dashboard/src/features/*`.
- `packages/contracts` is the single wire-format definition. Types are derived
  with `z.infer` — never hand-written twice.
- The surveyor app shares types **at the source**: being TypeScript, it imports
  `@sensegrid/contracts` directly — the same package the dashboard and backend use.
  The backend still emits OpenAPI at `/api/docs` as human/external API documentation.

## Documentation

- [Design → Production workflow](docs/design/design-to-production-workflow.md) —
  how Claude Design output becomes production UI without technical debt.
- [Architecture](docs/architecture/README.md) — boundaries, decisions, conventions.
- Per-package READMEs live next to each `package.json`.

## Quality gates

Every change must keep `lint`, `typecheck`, `test`, and `build` green. CI runs all
four on every push and pull request (see `.github/workflows/ci.yml`).
