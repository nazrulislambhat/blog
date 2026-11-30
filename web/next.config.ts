import type { NextConfig } from "next";

/** Production builds are a static export (out/), served by Vercel (web/vercel.json has headers and redirects). Content comes from content/posts,
 *  which scripts/sync-sanity.mjs fills from Sanity before each build when SANITY_PROJECT_ID is set. */
const isExport = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  images: { unoptimized: true, remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] }, // images are pre-optimised WebP from brand/tools
  trailingSlash: false,
};

export default nextConfig;
