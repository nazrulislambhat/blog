import type { NextConfig } from "next";

/**
 * Production builds are a static export (out/) for Cloudflare Pages.
 * The Keystatic admin (files named *.cms.tsx / *.cms.ts) only exists in `next dev`,
 * because a static site can't serve its API routes. Sanity replaces it in M3.
 */
const isExport = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  pageExtensions: isExport ? ["tsx", "ts"] : ["cms.tsx", "cms.ts", "tsx", "ts"],
  images: { unoptimized: true }, // images are pre-optimised WebP from brand/tools; no image server on Pages
  trailingSlash: false,
};

export default nextConfig;
