import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jeoswap',
    short_name: 'Jeoswap',
    description: 'India\'s Smart Energy & Battery Swapping Ecosystem',
    start_url: 'https://www.jeoswap.com',
    display: 'standalone',
    background_color: '#006e2d',
    theme_color: '#006e2d',
    icons: [
      {
        src: '/images/jslogo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/images/logo.png',
        sizes: '192x192 512x512',
        type: 'image/png',
      }
    ],
  }
}
