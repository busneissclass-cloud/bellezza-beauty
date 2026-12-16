import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Fragrance and Personal Care merged into Body Care.
    return [
      { source: "/fragrance", destination: "/body-care", statusCode: 301 },
      { source: "/fragrance/:path*", destination: "/body-care", statusCode: 301 },
      { source: "/personal-care", destination: "/body-care", statusCode: 301 },
      { source: "/personal-care/:path*", destination: "/body-care", statusCode: 301 },
    ];
  },
};

export default nextConfig;
