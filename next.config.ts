import type { NextConfig } from "next";

// Static export: `next build` writes a plain static site to /out,
// which Cloudflare Pages serves from its edge with no server needed.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
