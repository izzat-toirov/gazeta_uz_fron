import type { NextConfig } from "next";

// next.config.js
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // TS xatolariga qaramay build qilish
  },
  eslint: {
    ignoreDuringBuilds: true, // ESLint xatolariga qaramay build qilish
  },
};  

export default nextConfig;
