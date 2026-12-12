import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL || 'https://eclipzsalon.in';
  const normalizedBase = (baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`).replace(
    /\/+$/,
    ''
  );

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: ['/images/', '/'],
      },
    ],
    sitemap: `${normalizedBase}/sitemap.xml`,
    host: normalizedBase,
  };
}
