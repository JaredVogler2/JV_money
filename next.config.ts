import type { NextConfig } from 'next';

const privateResponse = {
  key: 'Cache-Control',
  value: 'private, no-store, max-age=0, must-revalidate',
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }],
      },
      { source: '/', headers: [privateResponse] },
      {
        source: '/:route(ask|activity|plan|settings|sign-in|get-the-app)',
        headers: [privateResponse],
      },
      { source: '/api/:path*', headers: [privateResponse] },
    ];
  },
};

export default nextConfig;
