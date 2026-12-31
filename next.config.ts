import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Next.js 15 streams generateMetadata into <body> for browsers, so a plain
  // GET closes </head> before <title> / description. Matching every UA restores
  // blocking metadata and keeps those tags in the initial <head>.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    // GSC 404 export 2026-10-30 (233 URLs, scripts/seo/awsomebot-gsc-404-2026-10-30.txt):
    // - 223 bare /bot/:slug for bots still in catalog → /en/bot/:slug
    // - 10 retired product-lead / firstmate-the-only-bot-you-talk-to → nearest live slug
    // - stub /bot/apps → category home
    // Verified 2026-10-31 Asia/Shanghai: 233/233 follow to HTTP 200 on www.
    // localeDetection stays off so Accept-Language is not negotiated and the
    // vercel.json "/" → "/en" permanent redirect stays authoritative.
    const locales = "en|zh|ja|ko|es|fr|de";
    return [
      // Legacy list paths (not in GSC export; keep a safe fallback target)
      {
        source: `/:locale(${locales})/bots`,
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/bots",
        destination: "/en",
        permanent: true,
      },
      // Retired slugs → nearest live bot (keep before the generic /bot/:slug rule)
      {
        source: `/:locale(${locales})/bot/product-lead`,
        destination: "/:locale/bot/mercury-product-lead",
        permanent: true,
      },
      {
        source: "/bot/product-lead",
        destination: "/en/bot/mercury-product-lead",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/bot/firstmate-the-only-bot-you-talk-to`,
        destination: "/:locale/bot/firstmate",
        permanent: true,
      },
      {
        source: "/bot/firstmate-the-only-bot-you-talk-to",
        destination: "/en/bot/firstmate",
        permanent: true,
      },
      // Empty-description stub (GSC + sitemap slim) → category home
      {
        source: `/:locale(${locales})/bot/apps`,
        destination: "/:locale?category=engineering",
        permanent: true,
      },
      {
        source: "/bot/apps",
        destination: "/en?category=engineering",
        permanent: true,
      },
      // Bare /bot/:slug(+/) → English canonical for live bots
      {
        source: "/bot/:slug",
        destination: "/en/bot/:slug",
        permanent: true,
      },
      {
        source: "/bot/:slug/",
        destination: "/en/bot/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        source: "/favicon-:size.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/android-chrome-:size.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/logo.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/logo-64.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/og-image.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
