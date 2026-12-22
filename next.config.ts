import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // 90 for the hero photograph, 75 (the default) everywhere else
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
      {
        protocol: "https",
        hostname: "ambarhouse.com",
        pathname: "/cdn/shop/files/**",
      },
    ],
  },
};

export default nextConfig;
