/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // @sensegrid/ui is consumed as TypeScript source (no build step), so Next
  // transpiles it directly.
  transpilePackages: ["@sensegrid/ui"],
  experimental: {
    typedRoutes: true,
  },
  // The ui package uses extensionful ESM specifiers (`./button.js`) that resolve
  // to `.tsx`/`.ts` source. tsc (Bundler resolution) and vitest map these
  // natively; webpack does not, so `next build` needs the same alias or it fails
  // to resolve the source files.
  webpack: (config) => {
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js"],
      ".jsx": [".tsx", ".jsx"],
      ...config.resolve.extensionAlias,
    };
    return config;
  },
};

export default nextConfig;
