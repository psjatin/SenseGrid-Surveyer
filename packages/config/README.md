# @sensegrid/config

Single source of shared configuration for the monorepo. **Nothing here ships to
runtime** — it only configures build, lint, format, and design tokens.

## Contents

| Path                 | Purpose                                                            |
| -------------------- | ------------------------------------------------------------------ |
| `tsconfig/*.json`    | TypeScript presets: `library`, `react-library`, `nextjs`, `nestjs` |
| `eslint/*.js`        | Flat ESLint configs: `base`, `react`, `next`                       |
| `prettier/index.js`  | Shared Prettier config                                             |
| `tailwind/preset.js` | Design-token Tailwind preset (colors, radius, fonts)               |

## Usage

**tsconfig** — extend the relevant preset:

```jsonc
{ "extends": "@sensegrid/config/tsconfig/react-library" }
```

**eslint** — re-export from a package's `eslint.config.js`:

```js
import base from "@sensegrid/config/eslint/base";
export default base;
```

**prettier** — reference in `package.json`: `"prettier": "@sensegrid/config/prettier"`.

**tailwind** — add to a `tailwind.config.ts` `presets` array:

```ts
import preset from "@sensegrid/config/tailwind/preset";
export default { presets: [preset], content: [...] };
```

> Design tokens are defined once here and as CSS variables in
> `packages/ui/src/styles/globals.css`. Do not redefine colors in an app.
