import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Config updated to force reload
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
