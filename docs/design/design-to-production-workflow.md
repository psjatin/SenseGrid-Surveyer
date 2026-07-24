# Claude Design → Production UI — Engineering Workflow

**Project:** SenseGrid OD Surveyer — Supervisor/Owner Dashboard
**Audience:** Frontend engineers converting Claude Design output into production code
**Goal:** A maintainable, enterprise-grade design system — not a fast prototype.

---

## 0. The one rule that prevents all technical debt

> **The Claude Design export is a _specification_, not _source code_.**
> We read tokens and visual truth out of it. We never import its HTML into the app.

If you ever find yourself pasting generated markup into `apps/` or `packages/`, stop.
That is the exact thing this document exists to prevent.

---

## 1. Repository layout

```
apps/
  dashboard/          # Next.js (App Router) — this workflow targets this app
  surveyor-app/       # React Native + Expo — in the pnpm workspace
  backend/            # NestJS
packages/
  ui/                 # design system: tokens + primitives (Storybook)
  contracts/          # zod wire schemas + Supabase generated types
  domain/             # shared domain model (branded ids, roles, entities)
  shared/             # pure TS utilities (Result, guards)
  config/             # base tsconfig, eslint, prettier, tailwind preset
docs/
  design/
    reference/        # raw Claude Design export (HTML/CSS/assets) — READ-ONLY
    screenshots/      # per-breakpoint PNG targets for pixel comparison
    tokens.notes.md   # annotated token extraction decisions
    design-to-production-workflow.md   # this file
```

`docs/design/reference/` is excluded from eslint, prettier, and tsconfig.
It is for humans, not tooling.

---

## 2. What to export from Claude Design

| Artifact                       | Use                                             | Required? |
| ------------------------------ | ----------------------------------------------- | --------- |
| Full HTML/CSS bundle           | Source of truth for tokens + DOM structure      | **Yes**   |
| Screenshots @ 1440 / 768 / 375 | Pixel acceptance targets                        | **Yes**   |
| PDF                            | Stakeholder record only — never for engineering | Optional  |

Place the bundle in `docs/design/reference/`, screenshots in `docs/design/screenshots/`.

---

## 3. Rebuild order (strictly bottom-up)

```
Design → Tokens → Primitives → Composites → Shell → Pages
```

- **Tokens** first — everything references them.
- **Primitives** (Button, Input, Card, Table, Modal, Drawer) — domain-agnostic → `packages/ui`.
- **Composites** (StatCard, ProjectCard) — built from primitives.
- **Shell** (AppShell, Sidebar, Topbar).
- **Pages last, and thin** — pages are only composition. Any logic or bespoke styling
  in a page is a smell; push it into a component.

Never start at a page and extract components afterward.

---

## 4. Where each component lives

Rule: **domain-agnostic → `packages/ui`; imports a business type → `apps/dashboard/features/*`.**

| Component                                 | Location                           |
| ----------------------------------------- | ---------------------------------- |
| Button, Input, Card, Table, Modal, Drawer | `packages/ui`                      |
| StatCard, MapContainer                    | `packages/ui`                      |
| AppShell, Sidebar, Topbar (primitives)    | `packages/ui`                      |
| Sidebar nav items / Topbar content        | `apps/dashboard/components/layout` |
| ProjectCard, AssignmentTable, etc.        | `apps/dashboard/features/<module>` |

---

## 5. How to build a single component (do this every time)

1. **Define the API before the markup.** Write the props type first
   (`variant`, `size`, `state`, data props). If you can't name the props, you don't
   understand the component yet.
2. **Build on shadcn/Radix** for anything with behavior (Modal, Drawer, Table, Dropdown)
   so accessibility and keyboard handling come for free. We vendor the code into
   `packages/ui` — we own it.
3. **Model variants with `cva`**, not conditional class strings.
4. **Encode responsiveness in the component** with Tailwind breakpoint utilities —
   never copy the export's media queries. Recreate the _behavior_
   (sidebar → drawer, stat grid 4→2→1, table horizontal scroll).
5. **Write a Storybook/Ladle story** covering every variant and state.
6. **Visually diff against the reference** before marking it done.

---

## 6. Pixel-perfect verification loop

1. Serve the reference: `npx serve docs/design/reference` on one monitor.
2. Serve your implementation (Storybook or the running app) on the other, same viewport.
3. Overlay-diff (PerfectPixel extension, or Playwright/Chromatic snapshots vs the
   exported screenshots).
4. When it's off: **fix the token or the component — never patch the page.**
5. Verify all three breakpoints, all interaction states (hover/focus/disabled), dark mode.
6. CI runs Playwright visual-regression; drift fails the build.

---

## 7. First five commits

1. `chore: scaffold monorepo` — pnpm + Turborepo, `packages/config`, empty ui/contracts/domain/shared.
2. `feat(ui): design tokens from Claude Design` — export in docs, tokens → tailwind preset + CSS vars.
3. `feat(ui): core primitives` — Button/Input/Card/Table/Modal/Drawer on shadcn/Radix + stories.
4. `feat(dashboard): app shell` — App Router boot, AppShell/Sidebar/Topbar, responsive collapse.
5. `feat(dashboard): overview page` — composed from primitives, typed mock data, pixel-verified.

---

## 8. Type sharing across clients

Every client is TypeScript, so share **at the source**, not through codegen:

- `packages/contracts` (zod as source of truth) → dashboard, NestJS, **and the
  React Native surveyor app** all import it directly as a workspace dependency.
- NestJS still emits OpenAPI (Swagger module) at `/api/docs` — kept as human /
  external API documentation, no longer a codegen source for the mobile client.

One schema, three consumers, zero drift.

---

## 9. Definition of Done for any UI work

- [ ] No generated HTML imported from `docs/`.
- [ ] Domain-agnostic parts live in `packages/ui`; domain parts in `features/`.
- [ ] Props typed; variants via `cva`; behavior on Radix where applicable.
- [ ] Story exists for every variant/state.
- [ ] Matches reference at 1440 / 768 / 375 and in all states.
- [ ] Page (if any) is thin composition only.
- [ ] Visual-regression snapshot committed.
