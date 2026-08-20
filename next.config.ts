import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Panels are pre-rendered to AVIF/WebP by scripts/panels.mjs at fixed
    // widths; there are no user uploads. Skipping Next's image optimizer
    // drops sharp from the runtime and the .next/cache/images volume.
    unoptimized: true,
  },
};

export default nextConfig;
