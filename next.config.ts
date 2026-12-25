import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/impressum-/-kontakt", destination: "/impressum", permanent: true },
      { source: "/impressum-%2F-kontakt", destination: "/impressum", permanent: true },
    ];
  },
};

export default nextConfig;
