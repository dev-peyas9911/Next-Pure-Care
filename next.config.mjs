/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allows images from any domain
      },
      {
        protocol: 'http',
        hostname: '**', // Optional: allow http if needed
      },
    ],
  },
};

export default nextConfig;
