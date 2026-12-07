import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Audiomack cover art for the live catalogue.
      { protocol: "https", hostname: "i.audiomack.com", pathname: "/**" },
    ],
  } };
export default nextConfig;