/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // When you add Cloudinary or Sanity later, whitelist their domains here.
    // This tells Next.js it's safe to optimize images from these sources.
    remotePatterns: [
      // Uncomment when you set up Sanity:
      // { protocol: 'https', hostname: 'cdn.sanity.io' },
      // Uncomment when you set up Cloudinary:
      // { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};

module.exports = nextConfig;
