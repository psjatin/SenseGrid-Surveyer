# @sensegrid/shared

Framework-agnostic, pure TypeScript utilities. **No React, no NestJS, no I/O.**
Anything here must be safe to import from the dashboard, the backend, or another
package.

## Exports

- `Result<T, E>` — `ok` / `err` / `isOk` / `isErr` / `unwrap`
- Guards — `isDefined`, `isNonEmptyString`, `isRecord`, `assertNever`

## Scripts

```bash
pnpm --filter @sensegrid/shared build   # tsup → dist
pnpm --filter @sensegrid/shared test    # vitest
```
