import type { NextConfig } from 'next';
const nextConfig: NextConfig = { outputFileTracingRoot: process.cwd(), distDir: '.next-build', images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] } };
export default nextConfig;
