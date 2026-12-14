/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // GitHub Pages で /company/ のような URL を index.html として配る（/company は /company/ へ転送される）
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;