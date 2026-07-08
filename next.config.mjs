/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Static export cannot use the on-demand optimizer, so images are served
    // as pre-optimized files produced by scripts/optimize-images.mjs.
    unoptimized: true,
  },
};

export default nextConfig;
