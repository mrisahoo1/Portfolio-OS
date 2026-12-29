import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/journey", destination: "/", permanent: false }];
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
