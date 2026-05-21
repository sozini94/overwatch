/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'd15f34w2p8l1cc.cloudfront.net' },
      { protocol: 'https', hostname: 'blz-contentstack-images.akamaized.net' },
      { protocol: 'https', hostname: 'images.blz-contentstack.com' }
    ]
  }
};

export default nextConfig;
