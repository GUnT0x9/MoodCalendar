/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    unoptimized: true,
  },
  // Compression for faster transfer
  compress: true,
  // Optimize package imports for common libraries
  optimizePackageImports: [
    'lucide-react',
    'framer-motion',
    'date-fns',
    'recharts',
  ],
}

module.exports = nextConfig
