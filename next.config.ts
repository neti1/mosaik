import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use a project-specific build directory only in development to avoid lock conflicts
  // In production (Vercel), use the default .next directory
  ...(process.env.NODE_ENV === 'development' ? { distDir: ".next-mosaik" } : {}),
  // Ensure Turbopack uses this project as the workspace root (avoids parent lockfile confusion)
  turbopack: {
    root: ".",
  },
};

export default nextConfig;
