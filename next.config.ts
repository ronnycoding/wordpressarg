import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a self-contained server bundle (.next/standalone) so the production
  // Docker image deployed to Cloud Run ships only the files it needs.
  output: "standalone",
  // Pin the workspace root to this project so Next.js doesn't infer it from a
  // lockfile in a parent directory.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
