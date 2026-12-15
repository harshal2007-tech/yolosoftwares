import { dirname } from "path";
import { fileURLToPath } from "url";
import type { NextConfig } from "next";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The original site was a static export of hand-written HTML.
  // Keep the same behaviour: fully static, prerendered routes.
  output: "standalone",
  // The project lives inside the home directory, so pin the bundler root to
  // avoid Next picking up a parent lockfile.
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
