import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    ppr: true,
  },
  images: {
    remotePatterns: [
      {
        hostname: 'avatar.vercel.sh',
      },
    ],
  },
  rewrites: async () => {
    return [
      {
        source: '/insights',
        destination: '/chat',
      },
      {
        source: '/insights/:path*',
        destination: '/chat/:path*',
      },
    ];
  },
};

export default nextConfig;
