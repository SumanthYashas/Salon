import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL || 'https://eclipzsalon.in';
  const normalizedBase = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${normalizedBase}/sitemap.xml`,
  };
}
