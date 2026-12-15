import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // 4K masters in /public/photos; each device gets an AVIF/WebP resized to its screen.
  images: { formats: ["image/avif", "image/webp"], qualities: [70, 80] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
