import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronRight, MapPin } from 'lucide-react';
import { BLOG_ARTICLES } from '@/lib/salon-data';
import { SiteShell } from '@/components/SiteShell';
import { ArticleInteractiveExtras } from '@/components/ArticleInteractiveExtras';

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return {
      title: 'Guide Not Found | Eclipz Family Salon & Spa',
    };
  }

  return {
    title: `${article.title} | Eclipz Journal`,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `/blog/${article.slug}`,
      type: 'article',
      images: [
        {
          url: article.image,
          width: 1200,
          height: 675,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const baseUrl = (process.env.APP_URL || 'https://eclipzsalon.in').replace(/\/+$/, '');
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        url: `${baseUrl}/blog/${article.slug}`,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Eclipz Family Salon & Spa',
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/images/eclipz-family-salon-logo.svg`,
          },
        },
        image: {
          '@type': 'ImageObject',
          name: article.imageName,
          url: `${baseUrl}${article.image}`,
          caption: article.imageAlt,
        },
        keywords: `${article.category}, ${article.localDiscoveryTag}, Eclipz Family Salon & Spa`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: `${baseUrl}/blog/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell>
        <div className="bg-slate-50/70 border-b border-slate-200 px-4 sm:px-8 lg:px-12 py-4">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto max-w-4xl flex flex-wrap items-center gap-2 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-[#0A0A0A] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <Link href="/blog" className="hover:text-[#0A0A0A] transition-colors">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-[#0A0A0A] truncate max-w-[260px] sm:max-w-md">
              {article.title}
            </span>
          </nav>
        </div>

        <article className="bg-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl space-y-8">
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="font-display font-bold text-[#0A0A0A] tracking-[-0.03em] text-[clamp(1.85rem,4vw,3.1rem)] leading-[1.04]">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
                <span>By {article.author}</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
                  {article.localDiscoveryTag}
                </span>
              </div>
            </header>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 896px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
            </div>

            <div className="space-y-5 text-base leading-relaxed text-slate-700">
              <p className="text-lg font-medium text-[#0A0A0A] leading-relaxed">
                {article.excerpt}
              </p>
              {article.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ArticleInteractiveExtras
              articleId={article.id}
              tips={article.tips}
              relatedServiceIds={article.relatedServiceIds}
            />

            <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A0A0A] hover:text-[#0284C7] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Beauty Guides
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0284C7] hover:underline"
              >
                Explore 3D Treatment Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Related Guides for Internal SEO Linking */}
            <aside className="pt-8 border-t border-slate-200">
              <h2 className="font-display font-bold text-lg text-[#0A0A0A] mb-4">
                More Beauty &amp; Grooming Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherArticles.map((other) => (
                  <Link
                    key={other.id}
                    href={`/blog/${other.slug}`}
                    className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#0284C7]/60 transition-colors"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0284C7]">
                      {other.category}
                    </p>
                    <h3 className="mt-1 font-display font-semibold text-sm text-[#0A0A0A] group-hover:underline">
                      {other.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500">{other.readTime}</p>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </article>
      </SiteShell>
    </>
  );
}
