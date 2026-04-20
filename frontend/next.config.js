/** @type {import('next').NextConfig} */

const nextConfig = {
  experimental: {
    inlineCss: true,
  },
  images: { formats: ['image/avif', 'image/webp'] },
  compress: true,
  poweredByHeader: false,
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Keep modern-browser support and skip shipping the legacy nomodule polyfill bundle.
      config.plugins = config.plugins.filter((plugin) => {
        if (!plugin || plugin.constructor?.name !== 'CopyFilePlugin') {
          return true
        }

        const filePath = typeof plugin.filePath === 'string' ? plugin.filePath : ''
        return !filePath.includes('polyfill-nomodule')
      })

    }

    return config
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Long-term cache for the static pdfjs worker — it only changes on pdfjs-dist upgrades,
        // which require a fresh deploy. stale-while-revalidate lets Edge CDNs refresh in background.
        source: '/pdf.worker.min.mjs',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, stale-while-revalidate=86400',
          },
          { key: 'Content-Type', value: 'text/javascript' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/blog/compress-image-to-200kb', destination: '/blog/how-to-compress-image-under-200kb', permanent: true },
      { source: '/jpeg-to-pdf', destination: '/jpg-to-pdf', permanent: true },
      { source: '/compress-jpeg', destination: '/compress-jpg', permanent: true },
      { source: '/resize-jpeg', destination: '/resize-jpg', permanent: true },
      { source: '/pdf-to-jpeg', destination: '/pdf-to-jpg', permanent: true },
      { source: '/heif-to-jpg', destination: '/heic-to-jpg', permanent: true },
      { source: '/heif-to-png', destination: '/heic-to-png', permanent: true },
      { source: '/heif-to-pdf', destination: '/heic-to-pdf', permanent: true },
      { source: '/heif-to-avif', destination: '/heic-to-avif', permanent: true },
      { source: '/heif-to-webp', destination: '/heic-to-webp', permanent: true },
      { source: '/compress-heif', destination: '/compress-heic', permanent: true },
      { source: '/resize-heif', destination: '/resize-heic', permanent: true },
    ]
  },
}

module.exports = nextConfig
