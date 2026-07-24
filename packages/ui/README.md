# @sensegrid/ui

The SenseGrid design system: **domain-agnostic** React primitives, design tokens,
and the Tailwind preset. A component here never imports a business type — a
`Button` doesn't know what a "project" is. Domain-aware components
(`ProjectCard`, `AssignmentTable`) live in the dashboard's `features/`.

## What's here (foundation)

- `Button` — reference primitive showing the house pattern: `cva` variants,
  Radix `Slot` (`asChild`), `forwardRef`, tokens via Tailwind classes.
- `cn()` — the class-merge helper.
- `src/styles/tokens.css` — CSS-variable tokens, exported as
  `@sensegrid/ui/tokens.css`.

## How styling is wired

`tokens.css` holds only CSS variables (no `@tailwind` directives). The consumer
that renders utilities provides the directives and `@import`s the tokens —
Storybook via `.storybook/preview.css`, the dashboard via its `globals.css`.
This guarantees Tailwind generates utilities exactly once.

## Adding a component (the pattern)

1. Define the props type first.
2. Build on a Radix primitive if it has behavior (Modal, Drawer, Table).
3. Express every visual style as a `cva` variant — no one-off overrides.
4. Encode responsive behavior in the component with breakpoint utilities.
5. Add a `*.stories.tsx` covering all variants/states.
6. Add a `*.test.tsx`.
7. Export from `src/index.ts`.

## Scripts

```bash
pnpm --filter @sensegrid/ui storybook   # dev Storybook on :6006
pnpm --filter @sensegrid/ui test        # vitest + Testing Library
pnpm --filter @sensegrid/ui build       # tsup → dist
```
