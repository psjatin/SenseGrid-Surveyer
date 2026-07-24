/**
 * Jest rather than Vitest for this app only.
 *
 * The rest of the monorepo is on Vitest, and consistency would be preferable —
 * but React Native's test story is `jest-expo`, which supplies the RN module
 * mocks, the Metro-compatible transformer, and the native-module shims. There
 * is no maintained Vitest equivalent, and hand-rolling those mocks would be a
 * standing maintenance cost for no benefit.
 *
 * @type {import("jest").Config}
 */
module.exports = {
  preset: "jest-expo",
  transformIgnorePatterns: [
    // These ship untranspiled ESM/Flow and must go through Babel.
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|@sensegrid/.*))",
  ],
  testMatch: ["<rootDir>/src/**/*.test.{ts,tsx}"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};
