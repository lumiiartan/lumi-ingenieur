import type { NextConfig } from "next";

// The new version is a static site. Locally it runs at the root of its own dev server.
// On GitHub Pages it is built with NEXT_PUBLIC_BASE_PATH=/lumi-ingenieur/new-version.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [480, 800, 1200, 1600],
    imageSizes: [320],
  },
};

export default nextConfig;
