import os from "node:os";
import type { NextConfig } from "next";

function getLocalNetworkIps(): string[] {
  const interfaces = os.networkInterfaces();
  const ips = new Set<string>(["127.0.0.1"]);

  for (const entries of Object.values(interfaces)) {
    for (const entry of entries ?? []) {
      if (entry.family === "IPv4" && !entry.internal) {
        ips.add(entry.address);
      }
    }
  }

  return Array.from(ips);
}

const nextConfig: NextConfig = {
  allowedDevOrigins: getLocalNetworkIps(),
  devIndicators: false,
};

export default nextConfig;
