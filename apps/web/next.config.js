/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
      {
        source: '/preview/:path*',
        destination: 'http://localhost:3001/preview/:path*',
      },
      {
        source: '/p/:path*',
        destination: 'http://localhost:3001/p/:path*',
      },
    ];
  },
}

module.exports = nextConfig