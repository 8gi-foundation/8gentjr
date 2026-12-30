import { securityHeaders } from './security-headers.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages that used to send something out. Old links and installed icons lead to the app.
  async redirects() {
    return ['/sign-in', '/sign-up', '/parent-chat', '/feedback', '/parent-email-verification', '/consent'].flatMap((p) => [
      { source: p, destination: '/', permanent: false },
      { source: `${p}/:rest*`, destination: '/', permanent: false },
    ]);
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // The page the app opens with after "Delete everything": the browser drops cookies of the earlier sign-in too.
      {
        source: '/',
        has: [{ type: 'query', key: 'deleted' }],
        headers: [{ key: 'Clear-Site-Data', value: '"cookies"' }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.arasaac.org',
        pathname: '/pictograms/**',
      },
    ],
  },
};
export default nextConfig;
