# @sensegrid/dashboard

Supervisor/Owner dashboard — Next.js (App Router). **Foundation only:** it boots,
loads the design system and tokens, and validates env. No product pages or
business logic yet.

## Structure (target)

```
src/
  app/          # routes only — thin compositions
  features/     # one folder per module (projects, surveys, …) — the plug-in point
  components/   # app-local layout (AppShell, Sidebar nav items)
  lib/          # env, supabase clients, api client
```

## Styling

- Tokens come from `@sensegrid/ui/tokens.css` (imported once in `layout.tsx`).
- Tailwind uses the shared preset and scans `packages/ui` so design-system
  utilities are generated here.

## Setup

```bash
cp .env.example .env      # fill in Supabase values
pnpm --filter @sensegrid/dashboard dev
```

## Scripts

`dev` · `build` · `start` · `lint` · `typecheck` · `test`
