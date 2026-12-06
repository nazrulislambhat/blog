import type { NextConfig } from "next";

/** Production builds are a static export (out/), served by Cloudflare Workers static assets on
 *  blog.stacknothing.com (web/wrangler.jsonc). The site lives at the root of that domain, so there is no base path. */
const isExport = process.env.NODE_ENV === "production";
export const BASE_PATH = "";

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  images: { unoptimized: true }, // static export: no image server
  trailingSlash: false,
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
};

export default nextConfig;
