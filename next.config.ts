import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // Production ke liye chhoti image banayega
  turbopack: {
    root: __dirname, // Lockfile warning fix karega
  },
};

export default nextConfig;