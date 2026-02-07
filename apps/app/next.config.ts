import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  transpilePackages: ["@readlr/components", "@readlr/common-utils", "@readlr/validators", "@readlr/fonts"],
};

export default nextConfig;
