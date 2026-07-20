import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Image optimization with Sharp
  images: {
    formats: ['image/avif', 'image/webp'],
    domains: [
      // Add your WordPress domain here
      'wp-example.local',
      '127.0.0.1',
      'localhost',
    ],
    minimumCacheTTL: 60,
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // API rewrites for WordPress
  async rewrites() {
    return [
      // Forward specific API routes to WordPress if needed
      // {
      //   source: '/wp-api/:path*',
      //   destination: 'https://your-wp-site.com/wp-json/:path*',
      // },
    ];
  },

  reactStrictMode: true,
};

export default nextConfig;