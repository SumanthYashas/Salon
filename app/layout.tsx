import type { Metadata } from 'next';
import { Outfit, DM_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://eclipzsalon.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl.startsWith('http') ? siteUrl : `https://${siteUrl}`),
  title: 'Eclipz Family Salon & Spa | Electronic City, Bengaluru',
  description:
    'Unisex beauty salon & spa in Electronic City Phase I, Doddathoguru. Haircuts, facials, waxing, acrylic nails, bridal makeup, mehandi & massage. Call 096866 66677.',
  keywords: [
    'Eclipz Family Salon and Spa',
    'Beauty Parlour Electronic City Phase I',
    'Unisex Salon Doddathoguru',
    'Haircut and Hairstyling Electronic City',
    'Bridal Makeup and Mehandi Bengaluru 560100',
    'Facials Acne Treatments Skin Care Electronic City',
    'Body Waxing Brazilian Waxing Manicure Pedicure',
    'Acrylic Nails Eyelash Extensions Eyebrow Threading',
    'Nanoplasty Hair Botox Hair Smoothing Electronic City',
    'Global Hair Colour Hair Spa Doddathoguru',
    'Online Beauty Salon Booking Doddathoguru',
  ],
  authors: [{ name: 'Eclipz Family Salon & Spa' }],
  creator: 'Eclipz Family Salon & Spa',
  publisher: 'Eclipz Family Salon & Spa',
  category: 'Beauty & Personal Care',
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Eclipz Family Salon & Spa | Electronic City, Bengaluru',
    description:
      'Expert hair, skin, nails, bridal makeup, mehandi, and spa rituals for men and women at MSRK Complex, Doddathoguru, Electronic City Phase I.',
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Eclipz Family Salon & Spa',
    images: [
      {
        url: '/images/eclipz-hero-sunlit-beauty.jpg',
        width: 1200,
        height: 675,
        alt: 'Eclipz Family Salon & Spa — Natural glow beauty portrait in Electronic City, Bengaluru',
      },
      {
        url: '/images/eclipz-salon-interior-reception-doddathoguru.webp',
        width: 1200,
        height: 675,
        alt: 'Inside Eclipz Family Salon & Spa studio above Four Points Super Market in Doddathoguru',
      },
    ],
    videos: [
      {
        url: '/videos/eclipz-family-salon-spa-electronic-city-treatments.mp4',
        type: 'video/mp4',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eclipz Family Salon & Spa | Electronic City, Bengaluru',
    description:
      'Unisex beauty parlour, hair styling, skin care, bridal services, mehandi & spa in Doddathoguru, Electronic City Phase I.',
    images: ['/images/eclipz-hero-sunlit-beauty.jpg'],
  },
  icons: {
    icon: '/images/eclipz-family-salon-logo.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="font-sans-body bg-white text-[#0A0A0A] selection:bg-[#0A0A0A] selection:text-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
