import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/lib/salon-data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://eclipzsalon.in';
  const normalizedBase = (baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`).replace(
    /\/+$/,
    ''
  );
  const now = new Date();

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${normalizedBase}/blog/${article.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
    images: [`${normalizedBase}${article.image}`],
  }));

  return [
    {
      url: `${normalizedBase}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${normalizedBase}/images/eclipz-hero-sunlit-beauty.jpg`,
        `${normalizedBase}/images/eclipz-salon-interior-reception-doddathoguru.webp`,
        `${normalizedBase}/images/eclipz-salon-styling-chairs-electronic-city.webp`,
        `${normalizedBase}/images/eclipz-spa-bridal-suite-doddathoguru.webp`,
        `${normalizedBase}/images/eclipz-pedicure-spa-wash-station.webp`,
        `${normalizedBase}/images/eclipz-hair-wash-shampoo-station.webp`,
        `${normalizedBase}/images/eclipz-skincare-facial-treatment.jpg`,
        `${normalizedBase}/images/eclipz-hair-treatments-comb.jpg`,
        `${normalizedBase}/images/eclipz-bridal-mehandi-makeup.jpg`,
      ],
      videos: [
        {
          title: 'Eclipz Family Salon & Spa — Hair, Facial, Pedicure & Nail Treatments Reel',
          thumbnail_loc: `${normalizedBase}/images/eclipz-hero-sunlit-beauty.jpg`,
          description:
            'Inside Eclipz Family Salon & Spa in Doddathoguru, Electronic City Phase I: pedicure foot baths, nail artistry, hair colouring, brow lamination, and cryo facial rituals.',
          content_loc: `${normalizedBase}/videos/eclipz-family-salon-spa-electronic-city-treatments.mp4`,
          family_friendly: 'yes',
        },
      ],
    },
    {
      url: `${normalizedBase}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        `${normalizedBase}/images/eclipz-salon-styling-chairs-electronic-city.webp`,
        `${normalizedBase}/images/eclipz-spa-bridal-suite-doddathoguru.webp`,
      ],
    },
    {
      url: `${normalizedBase}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [
        `${normalizedBase}/images/eclipz-skincare-facial-treatment.jpg`,
        `${normalizedBase}/images/eclipz-hair-treatments-comb.jpg`,
        `${normalizedBase}/images/eclipz-bridal-mehandi-makeup.jpg`,
      ],
    },
    {
      url: `${normalizedBase}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...blogEntries,
    {
      url: `${normalizedBase}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${normalizedBase}/images/eclipz-salon-interior-reception-doddathoguru.webp`],
    },
    {
      url: `${normalizedBase}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
