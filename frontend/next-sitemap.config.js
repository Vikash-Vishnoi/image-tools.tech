/** @type {import('next-sitemap').IConfig} */
const SITE_URL = 'https://image-tools.tech';

function getOgImageForPath(path) {
  if (path === '/') {
    return `${SITE_URL}/og/home.png`;
  }

  if (path === '/blog') {
    return `${SITE_URL}/og/blog/index.png`;
  }

  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    return `${SITE_URL}/og/blog/${slug}.png`;
  }

  if (path.startsWith('/_')) {
    return undefined;
  }

  return `${SITE_URL}/og/${path.slice(1)}.png`;
}

module.exports = {
  siteUrl: SITE_URL,
  generateIndexSitemap: false,
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
  changefreq: 'weekly',
  autoLastmod: false,
  sitemapSize: 7000,
  exclude: [
    '/icon.png',
    '/file.png',
    '/globe.png',
    '/og/*',
    '/og-image.png',
    '/og-image-*.png',
    '/next.png',
    '/vercel.png',
    '/window.png',
  ],
  transform: async (config, path) => {
    const ogImage = getOgImageForPath(path);

    return {
      loc: path,
      changefreq: 'weekly',
      alternateRefs: config.alternateRefs ?? [],
      images: ogImage ? [{ loc: new URL(ogImage) }] : undefined,
    };
  },
}
