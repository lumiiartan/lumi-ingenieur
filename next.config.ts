import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(githubPages
    ? {
        output: "export" as const,
        basePath: "/lumi-ingenieur",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async redirects() {
          return [
            { source: "/impressum-/-kontakt", destination: "/impressum", permanent: true },
            { source: "/impressum-%2F-kontakt", destination: "/impressum", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
