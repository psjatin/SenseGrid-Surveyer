# Claude Design export — reference only

Drop the **full Claude Design HTML/CSS export** for the Supervisor Dashboard into
this folder.

## Rules

- This is a **specification, not source code.** Never import anything here from
  `apps/` or `packages/`.
- It is excluded from ESLint, Prettier, and TypeScript on purpose — it is for
  humans to read and compare against, not for tooling.
- Read design tokens out of the exported CSS into
  `packages/ui/src/styles/tokens.css` and `packages/config/tailwind/preset.js`.

## Using it

```bash
npx serve docs/design/reference    # serve the reference on one monitor
pnpm --filter @sensegrid/ui storybook   # build against it on the other
```

See [../design-to-production-workflow.md](../design-to-production-workflow.md).
