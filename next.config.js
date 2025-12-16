/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // experimental options removed (appDir is default in Next.js 13+)
  // revalidate removed (should be set per route or fetch, not in config)
};

module.exports = nextConfig;
