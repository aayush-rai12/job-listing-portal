import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse", "pdfjs-dist"],
  allowedDevOrigins: [
    "192.168.1.15",
    "192.168.1.15:3000"
  ],
};

export default nextConfig;