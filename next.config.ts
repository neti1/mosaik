import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use a project-specific build directory to avoid lock conflicts with other Next.js apps
  distDir: ".next-mosaik",
  // Ensure Turbopack uses this project as the workspace root (avoids parent lockfile confusion)
  turbopack: {
    root: ".",
  },
};

export default nextConfig;
