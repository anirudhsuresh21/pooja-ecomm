import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/product',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/product/:slug',
        destination: '/products/:slug',
        permanent: true,
      },
      {
        source: '/item/:slug',
        destination: '/products/:slug',
        permanent: true,
      },
      {
        source: '/orders',
        destination: '/account/orders',
        permanent: true,
      },
      {
        source: '/orders/:id',
        destination: '/account/orders/:id',
        permanent: true,
      },
      {
        source: '/samagri',
        destination: '/products?category=pooja-samagri',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
