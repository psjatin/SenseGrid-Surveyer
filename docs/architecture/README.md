# Architecture

How the SenseGrid OD Surveyer monorepo is put together, and the rules that keep it
maintainable as features land.

## 1. One repository, four deployables

| Deployable            | Stack                   | Location            |
| --------------------- | ----------------------- | ------------------- |
| Supervisor/Owner UI   | Next.js 15 (App Router) | `apps/dashboard`    |
| API                   | NestJS 11               | `apps/backend`      |
| Surveyor field app    | React Native + Expo     | `apps/surveyor-app` |
| Database/Auth/Storage | Supabase                | `supabase/`         |

All three deployables are TypeScript and share code through `packages/*`, all
orchestrated by Turborepo. The surveyor app is a **first-class member of the pnpm
workspace** — it imports `@sensegrid/contracts` and `@sensegrid/domain` as real
source dependencies, exactly like the dashboard does. Its only extra toolchain is
the Expo/Metro bundler for native builds.

## 2. Package boundaries

The rule is simple: **dependencies point inward, and `packages/` never imports from
`apps/`.**

| Package                | Owns                                         | May depend on     |
| ---------------------- | -------------------------------------------- | ----------------- |
| `@sensegrid/config`    | tsconfig/eslint/prettier/tailwind presets    | (nothing)         |
| `@sensegrid/shared`    | pure utilities — `Result`, type guards       | (nothing)         |
| `@sensegrid/contracts` | zod wire schemas, error envelope, pagination | zod               |
| `@sensegrid/domain`    | branded ids, roles, base entity              | contracts, shared |
| `@sensegrid/ui`        | design tokens + domain-agnostic primitives   | react, radix, cva |

`@sensegrid/ui` intentionally depends on **no** domain package. That is what makes
it reusable and what keeps future modules from requiring a redesign.

## 3. Contract sharing across three clients

Every client is TypeScript, so types are shared **at the source** — one zod
definition, imported directly by all three consumers, no codegen bridge:

```
packages/contracts (zod)  ──→  apps/dashboard      (parses API responses)
          │
          ├──→  apps/surveyor-app  (parses API responses — imports the same package)
          │
          └──→  apps/backend       (DTO validation)  ──emits──→  OpenAPI (/api/docs)
```

One schema definition, three consumers, no drift. `/health` already exercises this
whole path end to end.

The backend still publishes an OpenAPI document at `/api/docs`, but its role is now
**human/external API documentation** — not a codegen source for the mobile client.
Because the surveyor app is TypeScript, it consumes `@sensegrid/contracts` directly
and never needs generated models.

## 4. Where UI code lives

| Kind                          | Location                               |
| ----------------------------- | -------------------------------------- |
| Domain-agnostic primitive     | `packages/ui`                          |
| Domain-aware component        | `apps/dashboard/src/features/<module>` |
| App shell / nav content       | `apps/dashboard/src/components/layout` |
| Route (thin composition only) | `apps/dashboard/src/app`               |

A future module (Projects, Survey Definitions, Imports, Reports, Assignments,
Responses) plugs in as: a `features/` folder, a route folder, and one nav entry.
No redesign required — that is the point of the foundation.

## 5. Styling pipeline

Design tokens exist in exactly two places, and they agree:

1. `packages/ui/src/styles/tokens.css` — CSS variables (plain CSS, no `@tailwind`,
   no `@layer`), so it is importable from any context.
2. `packages/config/tailwind/preset.js` — maps those variables to Tailwind theme
   keys (`bg-primary`, `text-muted-foreground`, …).

Whoever runs Tailwind (the dashboard's `globals.css`, Storybook's `preview.css`)
owns the `@layer base` rules and imports the tokens. This guarantees Tailwind
generates utilities exactly once and avoids the duplicate-`@tailwind` trap.

**Never redefine a color in an app.** Change the token.

## 6. Testing strategy

| Layer         | Tool                             | What it asserts                         |
| ------------- | -------------------------------- | --------------------------------------- |
| Pure packages | Vitest (node)                    | Logic, schema parsing, id validation    |
| UI primitives | Vitest + Testing Library (jsdom) | Rendering, variants, a11y roles, events |
| Dashboard     | Vitest + Testing Library         | Composition renders                     |
| Backend       | Vitest                           | Controller output matches the contract  |
| Surveyor app  | Jest + jest-expo                 | App boots, primitives render (smoke)    |

The backend health test asserts the response parses against the shared zod schema —
so a contract change that breaks a client fails the backend build.

Visual-regression (Playwright/Chromatic against the Claude Design screenshots) is
added when the first real page lands.

## 7. Decisions worth knowing

- **pnpm + Turborepo** — content-hash caching and dependency-ordered task graphs;
  `dependsOn: ["^build"]` means packages always build before consumers.
- **Zod as the contract source of truth** rather than hand-written interfaces —
  one definition gives both compile-time types and runtime validation.
- **Branded ids** (`UserId`, `ProjectId`) — makes passing the wrong id a compile
  error rather than a production incident.
- **`Result` over exceptions** for expected failures in domain code.
- **shadcn/Radix rather than hand-rolled primitives** — accessibility and keyboard
  behavior are too expensive and too easy to get wrong to rebuild.
- **`tsup` for packages, `tsc` for NestJS** — Nest needs `emitDecoratorMetadata`,
  which esbuild does not support.
- **NestJS uses extensionless imports** (CommonJS convention); the ESM packages use
  explicit `.js` specifiers. Do not mix the two styles.

## 8. Adding a new shared package

1. `packages/<name>/` with `package.json` (`@sensegrid/<name>`, `private`, ESM).
2. Extend `@sensegrid/config/tsconfig/library` (or `react-library`).
3. Add `tsup.config.ts`, `vitest.config.ts`, `eslint.config.js`, `README.md`.
4. Wire the standard scripts: `build`, `lint`, `typecheck`, `test`, `clean`.
5. Add it as `"workspace:*"` where consumed — Turborepo handles ordering.
