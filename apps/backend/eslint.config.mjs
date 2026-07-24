import base from "@sensegrid/config/eslint/base";

/**
 * NestJS relies on decorators and DI; disable a couple of rules that fight the
 * framework's conventions.
 */
export default [
  ...base,
  {
    rules: {
      "@typescript-eslint/no-extraneous-class": "off",
    },
  },
];
