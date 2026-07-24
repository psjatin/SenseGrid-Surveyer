/**
 * Used by Storybook (Vite). `postcss-import` runs first so `preview.css` can
 * pull in `tokens.css` and `base.css` and have Tailwind process the `@apply`
 * and `@layer` rules inside them — matching the dashboard's pipeline exactly.
 */
export default {
  plugins: {
    "postcss-import": {},
    tailwindcss: {},
    autoprefixer: {},
  },
};
