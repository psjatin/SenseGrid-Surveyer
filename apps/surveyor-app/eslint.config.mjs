import react from "@sensegrid/config/eslint/react";

/**
 * The Expo app reuses the shared React config. `.expo/` and the native project
 * folders are generated output and are never linted.
 */
export default [
  ...react,
  {
    ignores: ["dist/**", ".expo/**", "android/**", "ios/**", "expo-env.d.ts"],
  },
  {
    // Metro/Babel/Jest configs are loaded by Node before any bundler runs, so
    // they must be CommonJS. The TS ESM-import rules do not apply to them.
    files: ["metro.config.js", "*.config.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
];
