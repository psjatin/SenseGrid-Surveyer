const { getDefaultConfig } = require("expo/metro-config");
const path = require("node:path");

/**
 * Metro configuration for a pnpm monorepo.
 *
 * Metro does not understand workspaces out of the box, and the two settings
 * below are what make `import { … } from "@sensegrid/contracts"` work inside
 * the app. Without them the bundler fails with an unhelpful
 * "Unable to resolve module" that looks like a typo but is not.
 *
 * 1. `watchFolders` — the shared packages live outside this app's directory.
 *    Metro only watches the project root by default, so edits to
 *    `packages/contracts` would not trigger a rebuild.
 *
 * 2. `nodeModulesPaths` — pnpm keeps most real packages in the root store and
 *    symlinks into each project. Metro must look in both places.
 *
 * `disableHierarchicalLookup` is deliberately left ON (the default is off; we
 * do not disable it) so Metro still walks up the tree — with pnpm's symlinked
 * layout, restricting resolution to the two paths above breaks transitive deps.
 */
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];

/**
 * Package-exports resolution is deliberately left OFF (the Expo SDK 52 default).
 *
 * The shared `@sensegrid/*` packages each expose a plain `main` field
 * (`./dist/index.js`) that is identical to their `exports.import` target, so
 * Metro resolves them correctly through classic `main`-field resolution — the
 * flag buys nothing here.
 *
 * Turning it ON, on the other hand, makes Metro interpret `@types/react`'s
 * malformed top-level `exports` *array* while resolving bare `react`, which
 * fails the bundle with an unresolved-`main` error. Keep this off until every
 * shared package needs a subpath export that `main` cannot express.
 */
config.resolver.unstable_enablePackageExports = false;

/**
 * Pin the singleton React packages to this app's own copies.
 *
 * Under pnpm, `@types/react` sits alongside `react` in the app's `node_modules`
 * and ships a package.json with an empty `main` and a non-standard `exports`
 * array. In this layout Metro can select the `@types/react` directory when
 * resolving a bare `react` import and then fail on the unresolvable `main`
 * ("specifies a `main` module field that could not be resolved"). Resolving
 * these three modules to an explicit file removes the ambiguity — and, because
 * React must be a singleton anyway, it is the correct thing to pin regardless.
 */
const pinnedModules = {
  react: require.resolve("react", { paths: [projectRoot] }),
  "react-dom": require.resolve("react-dom", { paths: [projectRoot] }),
  "react-native": require.resolve("react-native", { paths: [projectRoot] }),
};

const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const pinned = pinnedModules[moduleName];
  if (pinned) {
    return { type: "sourceFile", filePath: pinned };
  }
  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
