import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'JV Money Demo',
    short_name: 'JV Money',
    description:
      'Explore a sample money dashboard with fictional accounts and transactions.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f5f6fa',
    theme_color: '#f5f6fa',
    icons: [
      {
        src: '/pwa/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
