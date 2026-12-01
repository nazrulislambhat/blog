import type { NextConfig } from "next";

/** Production builds are a static export (out/) for Cloudflare Pages. The blog lives at stacknothing.com/blog:
 *  everything is built under the /blog base path, scripts/nest-out.mjs moves the files into out/blog/, and the
 *  proxy Worker (proxy/) serves them on stacknothing.com/blog*. */
const isExport = process.env.NODE_ENV === "production";
export const BASE_PATH = "/blog";

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  images: { unoptimized: true }, // no image server on Pages
  trailingSlash: false,
  basePath: BASE_PATH,
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
};

export default nextConfig;
