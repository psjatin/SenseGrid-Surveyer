/**
 * `postcss-import` must run FIRST. The design system ships its base layer as
 * `@sensegrid/ui/base.css`, which uses `@apply` and `@layer base`. Those only
 * work if the file is inlined into this app's CSS entry *before* Tailwind runs.
 * Without this plugin, webpack's css-loader would resolve the `@import` after
 * PostCSS and the `@apply` rules would reach the browser unprocessed.
 */
export default {
  plugins: {
    "postcss-import": {},
    tailwindcss: {},
    autoprefixer: {},
  },
};
