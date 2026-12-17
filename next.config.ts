import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "aayushdevfolio.vercel.app" }],
        destination: "https://aayushsingh.dev/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
