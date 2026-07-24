import nextPlugin from "@next/eslint-plugin-next";
import shared from "@sensegrid/config/eslint/next";

/**
 * Dashboard lint config: the shared React/Next flat config plus Next's own
 * rules (recommended + core-web-vitals), wired explicitly because
 * `eslint-config-next` is not yet a flat config.
 */
export default [
  ...shared,
  {
    files: ["**/*.{ts,tsx,js,jsx,mjs}"],
    plugins: { "@next/next": nextPlugin },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
  },
];
