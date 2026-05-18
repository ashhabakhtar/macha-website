import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Static export for GitHub Pages ──
  output: "export",

  // GitHub Pages: if repo is at username.github.io, basePath is '/'
  // If repo is at username.github.io/repo-name, set basePath to '/repo-name'
  // Leave empty for root deployment (username.github.io)
  basePath: "",

  // Required for static export: disable server-side image optimization
  images: {
    unoptimized: true,
  },

  // Trailing slash for GitHub Pages compatibility
  trailingSlash: true,
};

export default nextConfig;
