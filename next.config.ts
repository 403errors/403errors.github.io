import type { NextConfig } from "next";
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  // ---------- Static Export (GitHub Pages) ----------
  output: "export",

  // ---------- Images ----------
  images: {
    unoptimized: true,
  },

  // ---------- Compiler ----------
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  // ---------- Experimental ----------
  experimental: {
    optimizePackageImports: ["gsap", "framer-motion", "three"],
  },
};

export default withBundleAnalyzer(nextConfig);
