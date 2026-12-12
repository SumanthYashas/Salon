import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { BlogPageClient } from '@/components/BlogPageClient';
import { BLOG_ARTICLES } from '@/lib/salon-data';

export const metadata: Metadata = {
  title: 'Beauty Journal & Salon Guides | Eclipz Electronic City',
  description:
    'Expert haircare, hard-water Nanoplasty tips, acne skincare, bridal mehandi timelines, and spa wellness guides from Eclipz Family Salon & Spa in Electronic City.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Beauty Journal & Salon Guides | Eclipz Electronic City',
    description:
      'Local skincare, unisex hair care, bridal mehandi, and deep-tissue spa articles written by Eclipz Doddathoguru specialists.',
    url: '/blog',
    type: 'website',
  },
};

export default function BlogPage() {
  const baseUrl = (process.env.APP_URL || 'https://eclipzsalon.in').replace(/\/+$/, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Eclipz Beauty Journal & Local Guides',
    url: `${baseUrl}/blog`,
    blogPost: BLOG_ARTICLES.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${baseUrl}/blog/${post.slug}`,
      description: post.excerpt,
      author: { '@type': 'Person', name: post.author },
    })),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell>
        <div className="bg-slate-50/70 border-b border-slate-200 px-4 sm:px-8 lg:px-12 py-4">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-[1440px] flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0A0A0A] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-[#0A0A0A]">Beauty Journal</span>
          </nav>
        </div>

        <h1 className="sr-only">
          Beauty Journal and Local Hair, Skin, Bridal &amp; Spa Guides — Eclipz Family Salon &amp; Spa
        </h1>

        <BlogPageClient />
      </SiteShell>
    </>
  );
}
