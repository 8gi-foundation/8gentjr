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
    return [{ source: '/:path*', headers: securityHeaders }];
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
