import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Uncomment and update if deploying to github.io/repo-name (not root)
  // basePath: "/your-repo-name",
};

export default nextConfig;
