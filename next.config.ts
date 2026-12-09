import type { NextConfig } from "next";

/**
 * Security headers
 * ----------------
 * The site is static content plus one form endpoint. Keep the policy tight but
 * permissive enough for what is actually embedded:
 *   - Audiomack player iframes (www.audiomack.com)
 *   - YouTube / TikTok when a video is opened
 *   - Google Fonts is NOT needed: the type files are vendored locally
 *
 * `unsafe-inline` is required for style because Next injects critical CSS and
 * `motion` sets inline transform styles. Scripts keep 'unsafe-inline' off in
 * production but Next's runtime bootstrap needs 'unsafe-eval' only in dev, so it
 * is scoped there.
 */
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  // Next's bootstrap is an inline script; the app has no user-generated HTML.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.audiomack.com https://*.audiomack.com https://images.unsplash.com https://i.ytimg.com",
  "font-src 'self' data:",
  "media-src 'self' https://*.audiomack.com blob:",
  "frame-src https://audiomack.com https://*.audiomack.com https://www.youtube.com https://www.youtube-nocookie.com https://www.tiktok.com",
  "connect-src 'self' https://*.audiomack.com",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    // nothing on the site needs these; denying them shrinks the attack surface
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  // `pg` uses dynamic requires and native bits; keep it out of the bundler so
  // the Postgres pool works unchanged in the standalone server.
  serverExternalPackages: ["pg"],

  images: {
    // AVIF first (30-50% smaller than WebP), WebP as the fallback.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 768, 1024, 1280, 1600, 1920],
    imageSizes: [64, 96, 128, 180, 256, 384, 512],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      // Audiomack cover art for the live catalogue.
      { protocol: "https", hostname: "i.audiomack.com", pathname: "/**" },
      // Fallback photography used by a few editorial pages.
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },

  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Fingerprinted build output is immutable.
        source: "/_next/static/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Photography and the emblem change rarely, but not never.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },

  async redirects() {
    return [
      // The nav has always said /band; make the old/alternate spellings land.
      { source: "/the-band", destination: "/band", permanent: true },
      { source: "/about", destination: "/founder", permanent: true },
      { source: "/news", destination: "/events", permanent: true },
      { source: "/shop", destination: "/music", permanent: true },
    ];
  },
};

export default nextConfig;
