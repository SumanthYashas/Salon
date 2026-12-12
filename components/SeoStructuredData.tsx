import React from 'react';
import {
  BLOG_ARTICLES,
  CLIENT_REVIEWS,
  SALON_FAQS,
  SALON_INFO,
  SALON_SERVICES,
} from '@/lib/salon-data';

export function SeoStructuredData() {
  const baseUrl = process.env.APP_URL || 'https://eclipzsalon.in';
  const normalizedBase = (baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`).replace(
    /\/+$/,
    ''
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${normalizedBase}/#website`,
        url: `${normalizedBase}/`,
        name: SALON_INFO.brandName,
        description:
          'Official website of Eclipz Family Salon & Spa in Doddathoguru, Electronic City Phase I, Bengaluru.',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': `${normalizedBase}/#webpage`,
        url: `${normalizedBase}/`,
        name: 'Eclipz Family Salon & Spa | Electronic City, Bengaluru',
        isPartOf: { '@id': `${normalizedBase}/#website` },
        about: { '@id': `${normalizedBase}/#salon` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${normalizedBase}/images/eclipz-hero-sunlit-beauty.jpg`,
        },
        description:
          'Unisex beauty salon & spa in Doddathoguru, Electronic City Phase I. Haircuts, Nanoplasty, facials, waxing, acrylic nails, bridal makeup, mehandi & massage.',
        inLanguage: 'en-IN',
      },
      {
        '@type': ['BeautySalon', 'HairSalon', 'DaySpa'],
        '@id': `${normalizedBase}/#salon`,
        name: SALON_INFO.brandName,
        alternateName: 'Eclipz Salon & Beauty Parlour',
        description:
          'Eclipz Family Salon & Spa is an established unisex beauty salon in Doddathoguru, Electronic City Phase I, offering professional haircuts, nanoplasty, hair botox, global hair colour, facials, acne care, manicures, pedicures, acrylic nails, waxing, bridal make-up, mehandi, and spa massages for men and women.',
        url: normalizedBase,
        telephone: '+91-96866-66677',
        priceRange: '₹₹',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          bestRating: '5',
          worstRating: '1',
          reviewCount: '1200',
        },
        review: CLIENT_REVIEWS.map((rev) => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: rev.clientName,
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: rev.rating,
            bestRating: '5',
            worstRating: '1',
          },
          name: rev.treatmentNote,
          reviewBody: rev.quote,
          itemReviewed: {
            '@id': `${normalizedBase}/#salon`,
          },
        })),
        image: [
          {
            '@type': 'ImageObject',
            name: 'eclipz-salon-interior-reception-doddathoguru.webp',
            url: `${normalizedBase}/images/eclipz-salon-interior-reception-doddathoguru.webp`,
            caption: 'Eclipz Family Salon & Spa panoramic reception, styling chairs, and wash station in Doddathoguru',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-salon-styling-chairs-electronic-city.webp',
            url: `${normalizedBase}/images/eclipz-salon-styling-chairs-electronic-city.webp`,
            caption: 'Main unisex hair styling floor and branding at Eclipz Family Salon & Spa Electronic City',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-spa-bridal-suite-doddathoguru.webp',
            url: `${normalizedBase}/images/eclipz-spa-bridal-suite-doddathoguru.webp`,
            caption: 'Private spa massage and bridal therapy room at Eclipz Doddathoguru',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-pedicure-spa-wash-station.webp',
            url: `${normalizedBase}/images/eclipz-pedicure-spa-wash-station.webp`,
            caption: 'Pedicure spa bowls and hair wash recliner at Eclipz Electronic City',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-hair-wash-shampoo-station.webp',
            url: `${normalizedBase}/images/eclipz-hair-wash-shampoo-station.webp`,
            caption: 'Shampoo conditioning wash chairs and pedicure lounge at Eclipz Family Salon & Spa',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-hero-sunlit-beauty.jpg',
            url: `${normalizedBase}/images/eclipz-hero-sunlit-beauty.jpg`,
            caption: 'Eclipz Family Salon & Spa natural beauty glow portrait',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-skincare-facial-treatment.jpg',
            url: `${normalizedBase}/images/eclipz-skincare-facial-treatment.jpg`,
            caption: 'Facial skin care and eyebrow beautification at Eclipz Salon',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-hair-treatments-comb.jpg',
            url: `${normalizedBase}/images/eclipz-hair-treatments-comb.jpg`,
            caption: 'Hair treatments, nanoplasty, blow dry, and conditioning at Eclipz Electronic City',
          },
          {
            '@type': 'ImageObject',
            name: 'eclipz-bridal-mehandi-makeup.jpg',
            url: `${normalizedBase}/images/eclipz-bridal-mehandi-makeup.jpg`,
            caption: 'Bridal services, wedding make-up, and organic mehandi artistry',
          },
        ],
        subjectOf: {
          '@type': 'VideoObject',
          name: 'Eclipz Family Salon & Spa — Hair, Facial, Pedicure & Nail Treatments Reel',
          description:
            'Inside Eclipz Family Salon & Spa in Doddathoguru, Electronic City Phase I: soothing pedicure foot soaks, precision nail artistry, custom hair colour, brow shaping, and skin treatments.',
          thumbnailUrl: `${normalizedBase}/images/eclipz-hero-sunlit-beauty.jpg`,
          contentUrl: `${normalizedBase}/videos/eclipz-family-salon-spa-electronic-city-treatments.mp4`,
          uploadDate: '2026-12-12',
        },
        logo: {
          '@type': 'ImageObject',
          name: 'eclipz-family-salon-logo.svg',
          url: `${normalizedBase}/images/eclipz-family-salon-logo.svg`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'MSRK Complex, 96/3, Post, above Four Points Super Market, Doddathoguru, Electronic City Phase I',
          addressLocality: 'Electronic City, Doddathoguru',
          addressRegion: 'Karnataka',
          postalCode: '560100',
          addressCountry: 'IN',
        },
        areaServed: [
          'Electronic City Phase I',
          'Doddathoguru',
          'Neeladri Nagar',
          'Konappana Agrahara',
          'Bengaluru',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '09:30',
            closes: '21:00',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Eclipz Family Salon & Spa Services',
          itemListElement: SALON_SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              description: service.description,
            },
          })),
        },
      },
      {
        '@type': 'Blog',
        '@id': `${normalizedBase}/#blog`,
        name: 'Eclipz Beauty Journal & Local Salon Discovery',
        description:
          'Beauty tips, skincare routines, bridal mehandi timelines, and local salon guides for Electronic City Phase I & Doddathoguru, Bengaluru.',
        blogPost: BLOG_ARTICLES.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${normalizedBase}/blog/${post.slug}`,
          description: post.excerpt,
          author: {
            '@type': 'Person',
            name: post.author,
          },
          image: {
            '@type': 'ImageObject',
            name: post.imageName,
            url: `${normalizedBase}${post.image}`,
            caption: post.imageAlt,
          },
          keywords: `${post.category}, ${post.localDiscoveryTag}, Eclipz Family Salon & Spa`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${normalizedBase}/#faq`,
        mainEntity: SALON_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
