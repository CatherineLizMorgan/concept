/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    // Self-host images for China accessibility
    unoptimized: false,
  },
  // Optimize for production
  swcMinify: true,
  // Ensure compatibility with China's network infrastructure
  compress: true,
  // Allow for internationalization in the future
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
  },
}

export default nextConfig
