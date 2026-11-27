/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vbnsrkdwcwyuhxuqzdrd.supabase.co',
      },
    ],
  },
};

module.exports = nextConfig;