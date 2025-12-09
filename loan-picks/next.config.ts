import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    // Keep Turbopack rooted to this project (avoid picking parent lockfiles)
    root: ".",
  },
};

export default nextConfig;
