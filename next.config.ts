import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          source: "/uploads/:filename",
          destination: "/api/uploads/:filename",
        },
      ],
    };
  },
  async redirects() {
    return [
      // Force www -> non-www HTTPS canonical domain (permanent)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.aitoolsnest.com" }],
        destination: "https://aitoolsnest.com/:path*",
        permanent: true,
      },
      // Force HTTP -> HTTPS on aitoolsnest.com (when behind Hostinger proxy)
      {
        source: "/:path*",
        has: [
          { type: "header", key: "x-forwarded-proto", value: "http" },
          { type: "host", value: "aitoolsnest.com" },
        ],
        destination: "https://aitoolsnest.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
