import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2560],
    qualities: [45, 55, 75],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
