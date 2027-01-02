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
    // English is served directly at "/" and "/bot/:slug" (localePrefix: "as-needed").
    // Redirect legacy "/en" paths permanently to the root canonical URLs.
    const locales = "zh|ja|ko|es|fr|de";
    return [
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // Legacy list paths
      {
        source: `/:locale(${locales})/bots`,
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/bots",
        destination: "/",
        permanent: true,
      },
      // Retired slugs → nearest live bot
      {
        source: `/:locale(${locales})/bot/product-lead`,
        destination: "/:locale/bot/mercury-product-lead",
        permanent: true,
      },
      {
        source: "/bot/product-lead",
        destination: "/bot/mercury-product-lead",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/bot/firstmate-the-only-bot-you-talk-to`,
        destination: "/:locale/bot/firstmate",
        permanent: true,
      },
      {
        source: "/bot/firstmate-the-only-bot-you-talk-to",
        destination: "/bot/firstmate",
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
        destination: "/?category=engineering",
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
