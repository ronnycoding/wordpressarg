import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Next.js doesn't infer it from a
  // lockfile in a parent directory.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
