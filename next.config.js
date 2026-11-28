/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['images.unsplash.com', 'github.com'],
    unoptimized: true,
    loader: 'custom',
    loaderFile: './image-loader.js'
  },
  async redirects() {
    const portfolioRedirects = [
      { from: '/work/visibilityos-audit', to: '/work' },
      { from: '/work/dacha-tv', to: '/work' },
      { from: '/work/appointment-booking-automation', to: '/work/portfolio-enquiry-intake' },
      { from: '/work/hotel-natsionalny', to: '/work/hotel-natsionalny-wordpress' },
    ];

    return ['', '/ua', '/ru'].flatMap((prefix) =>
      portfolioRedirects.map(({ from, to }) => ({
        source: `${prefix}${from}`,
        destination: `${prefix}${to}`,
        permanent: false,
      })),
    );
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      module: false,
      path: false,
      process: false,
    };
    return config;
  }
};
module.exports = nextConfig;
