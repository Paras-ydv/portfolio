import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Vercel's Hobby plan has a monthly image-optimization allowance. Once it is
     * spent, /_next/image answers new source images with HTTP 402
     * (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) and next/image falls through to
     * its alt text - so every image already cached keeps working and only newly
     * added ones appear broken, which is a confusing way to find out.
     *
     * Everything here is a static asset we control and have already sized and
     * compressed, so the optimizer was buying us very little. Serving the files
     * directly removes the quota from the critical path entirely.
     *
     * The knobs below are inert while this is true. They are kept so that
     * flipping it back is the whole job, on a plan with a real allowance.
     */
    unoptimized: true,
    deviceSizes: [360, 414, 640, 768, 1024, 1280],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2678400,
    qualities: [60, 70, 75, 90, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
        port: "",
        pathname: "/media/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "github.com",
        port: "",
        pathname: "/Paras-ydv.png",
        search: "",
      },
      {
        protocol: "https",
        hostname: "unavatar.io",
        port: "",
        pathname: "/twitter/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
