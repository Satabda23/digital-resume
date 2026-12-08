import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow isolated visual previews without colliding with a running dev server.
  distDir: process.env.NEXT_BUILD_DIR || ".next",
};

export default nextConfig;
