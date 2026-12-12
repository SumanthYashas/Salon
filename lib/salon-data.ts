export type ServiceCategory =
  | 'skin-care'
  | 'hair-treatments'
  | 'body-rituals'
  | 'bridal-nails';

export type ClientAudience = 'Unisex' | 'Women' | 'Men' | 'Bridal';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  audience: ClientAudience;
  duration: string;
  startingPrice: string;
  description: string;
  image: string;
  imageAlt: string;
  popular?: boolean;
}

export interface ServicePillar {
  id: ServiceCategory | 'all';
  title: string;
  shortLabel: string;
  countLabel: string;
  image: string;
  imageName: string;
  imageAlt: string;
  description: string;
}

export interface ClientReview {
  id: string;
  rating: string;
  quote: string;
  clientName: string;
  reviewerBadge?: string;
  reviewDateLabel: string;
  stylistName?: string;
  treatmentNote: string;
  ownerReply?: string;
  image: string;
  imageAlt: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  localDiscoveryTag: string;
  image: string;
  imageName: string;
  imageAlt: string;
  excerpt: string;
  tips: string[];
  body: string[];
  relatedServiceIds: string[];
}

export const SALON_INFO = {
  brandName: 'Eclipz Family Salon & Spa',
  shortName: 'Eclipz',
  tagline: 'Your glow begins here. Welcome to Eclipz.',
  phoneDisplay: '096866 66677',
  phoneHref: 'tel:+919686666677',
  whatsappHref: 'https://wa.me/919686666677',
  addressFull:
    'MSRK Complex, 96/3, Post, above Four Points Super Market, Doddathoguru, Electronic City Phase I, Electronic City, Doddathoguru, Karnataka 560100',
  addressShort:
    'MSRK Complex, 96/3, Above Four Points Super Market, Doddathoguru, Electronic City Phase I, Bengaluru 560100',
  landmarkNote: 'Above Four Points Super Market · Doddathoguru Main Road',
  hoursSummary: 'Open Daily · 9:30 AM – 9:00 PM',
};

export const MARQUEE_SERVICES = [
  'HAIRCUT & STYLING',
  'NANOPLASTY & HAIR BOTOX',
  'FACIALS & ACNE CARE',
  'BRIDAL SERVICES',
  'ORGANIC MEHANDI',
  'ACRYLIC NAILS',
  'EYELASH EXTENSIONS',
  'BRAZILIAN WAXING',
  'SPA & MASSAGE',
  'BLOW DRY & CONDITIONING',
  'EYEBROW THREADING',
  'MANICURE & PEDICURE',
  'MEN’S GROOMING & SHAVING',
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'skin-care',
    title: 'SKIN CARE',
    shortLabel: 'Skin Care & Brows',
    countLabel: '10 services',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageName: 'eclipz-skincare-facial-treatment.jpg',
    imageAlt:
      'Radiant facial skin care and eyebrow beautification treatment at Eclipz Family Salon & Spa in Electronic City',
    description:
      'Clinical facials, acne care, sun-tanning reversal, precision eyebrow shaping, threading, and lash artistry.',
  },
  {
    id: 'body-rituals',
    title: 'BODY RITUALS & BRIDAL',
    shortLabel: 'Spa, Nails & Bridal',
    countLabel: '14 services',
    image: '/images/eclipz-spa-body-rituals.jpg',
    imageName: 'eclipz-spa-body-rituals.jpg',
    imageAlt:
      'Serene spa massage room and body rituals sanctuary at Eclipz Family Salon & Spa Doddathoguru',
    description:
      'Restorative spa massages, hygienic waxing, acrylic nails, manicure & pedicure, bridal makeovers, and mehandi.',
  },
  {
    id: 'hair-treatments',
    title: 'HAIR TREATMENTS',
    shortLabel: 'Hair & Grooming',
    countLabel: '6 services',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageName: 'eclipz-hair-treatments-comb.jpg',
    imageAlt:
      'Healthy glossy hair treatment and precision styling with wooden comb at Eclipz Salon Electronic City',
    description:
      'Tailored haircuts for men and women, Nanoplasty, hair botox, blow drys, shampoo & conditioning, hair extensions, and classic shaving.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'farhana-k-nanoplasty',
    rating: '5.0',
    quote:
      'Got Nanoplasty done at Eclipz Salon, and I must say Bhagwati did an excellent job. She explained everything clearly, took such good care during the process, and the results are beyond my expectations. My hair looks super healthy and straight. Highly recommend her!',
    clientName: 'Farhana K',
    reviewerBadge: 'Local Guide · 17 reviews',
    reviewDateLabel: 'Google Review',
    stylistName: 'Bhagwati',
    treatmentNote: 'Nanoplasty Hair Treatment',
    ownerReply:
      'Thank you so much for compliments. It helps our team to keep up the good work all the time.',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Smooth healthy straight Nanoplasty hair results by Bhagwati at Eclipz Family Salon & Spa',
  },
  {
    id: 'tejavenu-beard-massage',
    rating: '5.0',
    quote:
      'Ajay did a good beard trim same exactly what I expected, and head massage as well—fully impressed.',
    clientName: 'Tejavenu',
    reviewerBadge: '3 reviews',
    reviewDateLabel: '3 months ago',
    stylistName: 'Ajay',
    treatmentNote: 'Beard Trim & Head Massage',
    image: '/images/eclipz-mens-women-salon-styling.jpg',
    imageAlt: 'Precision men beard trim and relaxing head massage by Ajay at Eclipz Electronic City',
  },
  {
    id: 'sindhu-s-nanoplasty',
    rating: '5.0',
    quote:
      'I recently got a nanoplasty treatment done, and I’m really happy with the results. The hairstylist Wasim was very professional and has done an excellent job. After the session, my hair felt silky, smooth, and much easier to manage. Overall, I had a great experience — excellent service, noticeable results.',
    clientName: 'Sindhu S',
    reviewerBadge: '3 reviews',
    reviewDateLabel: 'Google Review',
    stylistName: 'Wasim',
    treatmentNote: 'Nanoplasty · Silky Smooth Finish',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Silky smooth Nanoplasty finish by stylist Wasim at Eclipz Doddathoguru',
  },
  {
    id: 'mimansha-singh-haircut',
    rating: '5.0',
    quote:
      'I had a wonderful experience with Wasim. He is highly skilled and gave me a precise and stylish haircut just the way I wanted. His attention to detail and professionalism made the entire experience very comfortable. I truly appreciate his expertise and would definitely recommend him!',
    clientName: 'Mimansha Singh',
    reviewerBadge: '2 reviews',
    reviewDateLabel: 'Google Review',
    stylistName: 'Wasim',
    treatmentNote: 'Precision Stylish Haircut',
    image: '/images/eclipz-mens-women-salon-styling.jpg',
    imageAlt: 'Precision tailored women haircut by Wasim at Eclipz Family Salon & Spa',
  },
  {
    id: 'sania-khan-botox',
    rating: '5.0',
    quote:
      'Awesome services. Staff is very good and polite, especially Waseem who has done my botox treatment. It is just amazing. The results are just wow. Highly recommendable.',
    clientName: 'Sania Khan',
    reviewerBadge: '6 reviews',
    reviewDateLabel: 'Google Review',
    stylistName: 'Waseem',
    treatmentNote: 'Hair Botox Treatment',
    ownerReply:
      'Thank you for reviewing us. This makes our Eclipz team more confident and motivated. See you soon.',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Glossy hair botox treatment results by Waseem at Eclipz Electronic City',
  },
  {
    id: 'anusha-kondapalli-hairspa',
    rating: '5.0',
    quote:
      'Great place for beauty services. The hairdresser here Wasim is quite impressive with his skills. He gave me the haircut which is just perfect along with a soothing hair spa.',
    clientName: 'Anusha Kondapalli',
    reviewerBadge: 'Local Guide · 17 reviews',
    reviewDateLabel: 'Google Review',
    stylistName: 'Wasim',
    treatmentNote: 'Haircut & Soothing Hair Spa',
    image: '/images/eclipz-spa-body-rituals.jpg',
    imageAlt: 'Perfect haircut and soothing hair spa experience at Eclipz Doddathoguru',
  },
  {
    id: 'bhagyashree-acharya-hair',
    rating: '5.0',
    quote:
      'I came to this salon without any knowledge about them when my hair was very dull and chemically treated. To my surprise, they improved my hair quality so much and treat me like a personal customer.',
    clientName: 'Bhagyashree Acharya',
    reviewerBadge: '8 reviews',
    reviewDateLabel: 'Google Review',
    treatmentNote: 'Hair Repair & Conditioning',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Restorative hair conditioning care for chemically treated hair at Eclipz Salon',
  },
  {
    id: 'sreena-pillai-colour',
    rating: '5.0',
    quote:
      'Visited for global hair colour. Wasim gave good suggestions based on my need and was very patient. He did a very good job. Will recommend him if anyone is looking for hair colour.',
    clientName: 'Sreena Pillai',
    reviewerBadge: 'Local Guide · 25 reviews',
    reviewDateLabel: 'Google Review',
    stylistName: 'Wasim',
    treatmentNote: 'Global Hair Colour',
    image: '/images/eclipz-hero-sunlit-beauty.jpg',
    imageAlt: 'Custom global hair colour consultation with stylist Wasim at Eclipz Bengaluru',
  },
  {
    id: 'sumitra-bardhan-smoothing',
    rating: '5.0',
    quote:
      'I had a really great experience at this salon. I got hair smoothing done here on 31/5/2025. Waseem (hair stylist) was very experienced and well spoken and treated me very well. I will refer others for hair treatment.',
    clientName: 'Sumitra Bardhan',
    reviewerBadge: '2 reviews · 1 photo',
    reviewDateLabel: 'May 2025',
    stylistName: 'Waseem',
    treatmentNote: 'Hair Smoothing Transformation',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Smooth straight hair transformation after hair smoothing by Waseem at Eclipz',
  },
  {
    id: 'laks-priya-pedi-spa',
    rating: '5.0',
    quote:
      'I had a great experience at this salon. Bhagawati did an awesome job. I got a haircut, hair spa, and pedi spa services—the massage was very relaxing. Thanks Bhagawati.',
    clientName: 'Laks Priya',
    reviewerBadge: '7 reviews · 3 photos',
    reviewDateLabel: 'Google Review',
    stylistName: 'Bhagawati',
    treatmentNote: 'Haircut, Hair Spa & Pedi Spa',
    ownerReply:
      'Thank you so much for review. It helps our team to keep up the great work.',
    image: '/images/eclipz-spa-body-rituals.jpg',
    imageAlt: 'Relaxing hair spa, haircut, and pedicure spa massage with Bhagawati at Eclipz',
  },
  {
    id: 'ritika-dhall-head-massage',
    rating: '5.0',
    quote:
      'Very good service. Mainly Waseem’s service was good. I had the head massage and hair wash done. It’s really relaxing and worth the money.',
    clientName: 'Ritika Dhall',
    reviewerBadge: '6 reviews · 4 photos',
    reviewDateLabel: 'Google Review',
    stylistName: 'Waseem',
    treatmentNote: 'Head Massage & Hair Wash',
    ownerReply:
      'Thank you so much for your reply. The words from heart give our staff great motivation.',
    image: '/images/eclipz-spa-body-rituals.jpg',
    imageAlt: 'Relaxing head massage and hair wash ritual at Eclipz Family Salon & Spa',
  },
];

export const SALON_SERVICES: SalonService[] = [
  // Skin Care & Brows (10 services)
  {
    id: 'facials',
    name: 'Facials',
    category: 'skin-care',
    audience: 'Unisex',
    duration: '60 min',
    startingPrice: '₹1,299',
    description:
      'Customized hydrating, brightening, and lymphatic drainage facials tailored to Bengaluru weather and skin tone.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Customized hydrating facial treatment at Eclipz Family Salon & Spa',
    popular: true,
  },
  {
    id: 'skin-care',
    name: 'Skin Care Consultations & Peels',
    category: 'skin-care',
    audience: 'Unisex',
    duration: '45 min',
    startingPrice: '₹1,199',
    description:
      'Barrier-repair facials, enzyme resurfacing, and customized skin care regimens for dullness and uneven texture.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Clinical skin care consultation and enzyme facial at Eclipz',
  },
  {
    id: 'acne-treatments',
    name: 'Acne Treatments',
    category: 'skin-care',
    audience: 'Unisex',
    duration: '50 min',
    startingPrice: '₹1,499',
    description:
      'Deep pore detox, gentle extractions, salicylic calming masks, and soothing post-care.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Clarifying acne facial and pore detox at Eclipz Electronic City',
    popular: true,
  },
  {
    id: 'tanning',
    name: 'Tanning & De-Tan Rituals',
    category: 'skin-care',
    audience: 'Unisex',
    duration: '40 min',
    startingPrice: '₹699',
    description:
      'Sun-damage de-tan packs and natural bronzed glow treatments for face, neck, and arms.',
    image: '/images/eclipz-hero-sunlit-beauty.jpg',
    imageAlt: 'Natural sunlit glow and de-tan skin care treatment at Eclipz',
  },
  {
    id: 'eyebrow-shaping',
    name: 'Eyebrow Shaping',
    category: 'skin-care',
    audience: 'Unisex',
    duration: '20 min',
    startingPrice: '₹199',
    description:
      'Balanced architectural brow mapping matched to your bone structure for clean natural symmetry.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Precision eyebrow shaping and brow mapping at Eclipz',
  },
  {
    id: 'eyebrow-threading',
    name: 'Eyebrow Threading',
    category: 'skin-care',
    audience: 'Unisex',
    duration: '15 min',
    startingPrice: '₹80',
    description:
      'Gentle organic cotton threading with soothing aloe gel finish for crisp, redness-free arches.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Organic cotton eyebrow threading at Eclipz Beauty Parlour',
  },
  {
    id: 'eyebrow-beautification',
    name: 'Eyebrow Beautification & Lamination',
    category: 'skin-care',
    audience: 'Women',
    duration: '40 min',
    startingPrice: '₹899',
    description:
      'Brow tinting, conditioning lamination, and precision sculpting for fuller, camera-ready brows.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Eyebrow lamination and tinting beautification at Eclipz',
  },
  {
    id: 'eyelashes',
    name: 'Eyelashes Lift & Tint',
    category: 'skin-care',
    audience: 'Women',
    duration: '45 min',
    startingPrice: '₹1,199',
    description:
      'Keratin lash curl and deep pigment tint that keeps natural lashes lifted for up to six weeks.',
    image: '/images/eclipz-hero-sunlit-beauty.jpg',
    imageAlt: 'Natural keratin eyelash lift and tint at Eclipz Salon',
  },
  {
    id: 'eyelash-extensions',
    name: 'Eyelash Extensions',
    category: 'skin-care',
    audience: 'Women',
    duration: '90 min',
    startingPrice: '₹2,499',
    description:
      'Feather-light classic, hybrid, or volume silk lash extensions bonded individually with sensitive-safe adhesive.',
    image: '/images/eclipz-bridal-mehandi-makeup.jpg',
    imageAlt: 'Feather-light silk eyelash extensions at Eclipz Doddathoguru',
    popular: true,
  },
  {
    id: 'shaving',
    name: 'Shaving & Beard Sculpting',
    category: 'skin-care',
    audience: 'Men',
    duration: '30 min',
    startingPrice: '₹299',
    description:
      'Hot-towel straight-razor shave, sandalwood lather, and cooling after-shave balm for sensitive skin.',
    image: '/images/eclipz-salon-styling-chairs-electronic-city.webp',
    imageAlt: 'Men hot-towel straight-razor shaving and beard sculpting at Eclipz',
  },

  // Hair Treatments & Grooming (6 services)
  {
    id: 'haircut',
    name: 'Haircut',
    category: 'hair-treatments',
    audience: 'Unisex',
    duration: '45 min',
    startingPrice: '₹499',
    description:
      'Precision scissor and razor haircuts for women, men, and kids designed for effortless daily grow-out.',
    image: '/images/eclipz-salon-styling-chairs-electronic-city.webp',
    imageAlt: 'Precision unisex haircut chairs for men and women at Eclipz Salon',
    popular: true,
  },
  {
    id: 'hairstyling',
    name: 'Hairstyling',
    category: 'hair-treatments',
    audience: 'Unisex',
    duration: '45 min',
    startingPrice: '₹799',
    description:
      'Editorial waves, textured updos, executive styling, and festive braids finished with humidity-shield mist.',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Editorial hairstyling and smooth waves at Eclipz Electronic City',
  },
  {
    id: 'blow-dry',
    name: 'Blow Dry',
    category: 'hair-treatments',
    audience: 'Unisex',
    duration: '35 min',
    startingPrice: '₹449',
    description:
      'Bouncy round-brush blowout or sleek glass-hair finish with heat protectant serum.',
    image: '/images/eclipz-salon-styling-chairs-electronic-city.webp',
    imageAlt: 'Bouncy salon blow dry and hair finishing at Eclipz',
  },
  {
    id: 'shampoo-conditioning',
    name: 'Shampoo & Conditioning',
    category: 'hair-treatments',
    audience: 'Unisex',
    duration: '30 min',
    startingPrice: '₹399',
    description:
      'Sulfate-free scalp cleanse paired with deep moisture keratin conditioning and relaxing cranial massage.',
    image: '/images/eclipz-hair-wash-shampoo-station.webp',
    imageAlt: 'Nourishing shampoo recliners and deep conditioning hair wash lounge at Eclipz',
  },
  {
    id: 'hair-extensions',
    name: 'Hair Extensions',
    category: 'hair-treatments',
    audience: 'Women',
    duration: '120 min',
    startingPrice: '₹4,999',
    description:
      '100% Remy human hair seamless clip-in, micro-ring, and tape-in extensions matched seamlessly to your shade.',
    image: '/images/eclipz-hair-treatments-comb.jpg',
    imageAlt: 'Natural Remy human hair extensions matched seamlessly at Eclipz',
  },
  {
    id: 'beauty-parlour',
    name: 'Complete Beauty Parlour Rituals',
    category: 'hair-treatments',
    audience: 'Unisex',
    duration: '90 min',
    startingPrice: '₹1,799',
    description:
      'All-in-one family grooming packages combining haircut, conditioning spa, brow shaping, and glow cleanup.',
    image: '/images/eclipz-salon-interior-reception-doddathoguru.webp',
    imageAlt: 'Complete beauty parlour grooming studio at Eclipz Family Salon',
  },

  // Body Rituals, Spa, Nails & Bridal (14 services)
  {
    id: 'spa-services',
    name: 'Spa Services',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '75 min',
    startingPrice: '₹1,999',
    description:
      'Aromatherapy steam, mineral body polish, and restorative thermal rituals in private serene suites.',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt: 'Private luxury spa suite and restorative rituals at Eclipz',
    popular: true,
  },
  {
    id: 'massage',
    name: 'Massage Therapy',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '60 min',
    startingPrice: '₹1,499',
    description:
      'Swedish relaxation, deep-tissue neck/back release for IT professionals, and warm herbal oil Abhyanga.',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt: 'Deep-tissue and aromatherapy massage therapy suite at Eclipz Doddathoguru',
    popular: true,
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '30 min',
    startingPrice: '₹399',
    description:
      'Gentle Rica liposoluble and aloe cream waxing for smooth, irritation-free skin.',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt: 'Hygienic gentle aloe and Rica waxing suite at Eclipz Salon',
  },
  {
    id: 'body-waxing',
    name: 'Body Waxing',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '60 min',
    startingPrice: '₹1,199',
    description:
      'Full arms, legs, underarms, and back waxing using disposable spatulas and post-wax chamomile oil.',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt: 'Full body waxing treatment room with soothing chamomile oil at Eclipz',
  },
  {
    id: 'brazilian-waxing',
    name: 'Brazilian Waxing',
    category: 'body-rituals',
    audience: 'Women',
    duration: '40 min',
    startingPrice: '₹1,399',
    description:
      'Private, hygienic low-temperature hard peel wax formulated for delicate areas with minimal discomfort.',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt: 'Private hygienic Brazilian waxing suite at Eclipz Electronic City',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '40 min',
    startingPrice: '₹549',
    description:
      'Cuticle care, sea-salt exfoliation, hand massage, and high-gloss classic or gel polish finish.',
    image: '/images/eclipz-pedicure-spa-wash-station.webp',
    imageAlt: 'Nourishing manicure and hand massage ritual at Eclipz',
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '50 min',
    startingPrice: '₹699',
    description:
      'Warm botanical foot soak, heel smoothing, reflexology calf massage, and precision nail shaping.',
    image: '/images/eclipz-pedicure-spa-wash-station.webp',
    imageAlt: 'Warm botanical spa pedicure bowls and foot reflexology at Eclipz',
  },
  {
    id: 'acrylic-nails',
    name: 'Acrylic Nails',
    category: 'body-rituals',
    audience: 'Women',
    duration: '90 min',
    startingPrice: '₹1,899',
    description:
      'Sculpted acrylic nail extensions, French ombre, chrome finishes, and custom bridal nail art.',
    image: '/images/eclipz-bridal-mehandi-makeup.jpg',
    imageAlt: 'Custom sculpted acrylic nail extensions and nail art at Eclipz',
    popular: true,
  },
  {
    id: 'make-up',
    name: 'Make-up',
    category: 'body-rituals',
    audience: 'Women',
    duration: '60 min',
    startingPrice: '₹2,499',
    description:
      'Soft-glam, party, and editorial HD make-up using dermatologically tested luxury skin-first formulas.',
    image: '/images/eclipz-hero-sunlit-beauty.jpg',
    imageAlt: 'Soft-glam and HD party make-up artistry at Eclipz',
  },
  {
    id: 'make-up-services',
    name: 'Make-up Services & Makeovers',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: '75 min',
    startingPrice: '₹2,999',
    description:
      'Complete hair-and-makeup transformations, corporate headshot grooming, and pre-shoot styling.',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageAlt: 'Complete makeover and editorial make-up services at Eclipz',
  },
  {
    id: 'bridal-services',
    name: 'Bridal Services',
    category: 'body-rituals',
    audience: 'Bridal',
    duration: '180 min',
    startingPrice: '₹12,999',
    description:
      'HD & Airbrush bridal make-up, saree draping, hair extensions styling, and pre-bridal skin radiance plans.',
    image: '/images/eclipz-bridal-mehandi-makeup.jpg',
    imageAlt: 'Luxury bridal make-up and wedding hair styling at Eclipz Bengaluru',
    popular: true,
  },
  {
    id: 'wedding-event-preparation',
    name: 'Wedding & Event Preparation',
    category: 'body-rituals',
    audience: 'Bridal',
    duration: 'Custom',
    startingPrice: '₹7,499',
    description:
      'Tailored family, bridesmaid, and groom packages spanning facials, body spa, nails, and reception styling.',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt: 'Complete wedding and bridal preparation suite at Eclipz',
  },
  {
    id: 'mehandi',
    name: 'Mehandi Artistry',
    category: 'body-rituals',
    audience: 'Bridal',
    duration: '90 min',
    startingPrice: '₹1,499',
    description:
      '100% organic Sojat henna bridal, Arabic, and festive mehandi designs delivering rich deep maroon stain.',
    image: '/images/eclipz-bridal-mehandi-makeup.jpg',
    imageAlt: 'Intricate organic bridal mehandi henna art at Eclipz Salon',
    popular: true,
  },
  {
    id: 'online-booking',
    name: 'Online Beauty Salon Booking',
    category: 'body-rituals',
    audience: 'Unisex',
    duration: 'Instant',
    startingPrice: 'Free Reservation',
    description:
      'Reserve your preferred stylist, time slot, and multi-service package online with instant confirmation.',
    image: '/images/eclipz-salon-interior-reception-doddathoguru.webp',
    imageAlt: 'Online beauty salon booking reception at Eclipz Electronic City',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'electronic-city-skincare-guide',
    slug: 'electronic-city-monsoon-skincare-acne-detan-tips',
    title: 'Preventing Breakouts & Tanning in Electronic City’s Climate',
    category: 'Skin Care Tips',
    publishedDate: 'December 2026',
    readTime: '4 min read',
    author: 'Priya Nair · Lead Aesthetician, Eclipz',
    localDiscoveryTag: 'Electronic City Phase I · Doddathoguru',
    image: '/images/eclipz-skincare-facial-treatment.jpg',
    imageName: 'eclipz-skincare-facial-treatment.jpg',
    imageAlt:
      'Glass skin facial treatment and acne care guide at Eclipz Family Salon & Spa Electronic City Phase I',
    excerpt:
      'Daily commutes along Hosur Road and Neeladri Road expose skin to UV dust and AC dehydration. Here is how monthly facials and barrier-safe acne treatments restore clarity.',
    tips: [
      'Double-cleanse every evening after commuting past Hosur Road or Electronic City Flyover.',
      'Pair monthly lactic de-tan facials with lightweight niacinamide SPF 50.',
      'Avoid harsh physical scrubs on active acne; opt for calming salicylic enzyme facials.',
    ],
    body: [
      'Living and working around Doddathoguru and Electronic City Phase I means alternating between intense Bengaluru UV rays outdoors and dry recirculated office air indoors. Over time, this weakens the skin moisture barrier while trapping fine particulate dust inside pores.',
      'At Eclipz Family Salon & Spa above Four Points Super Market, our acne treatments begin with a soothing ultrasonic cleanse rather than abrasive steaming. Paired with targeted de-tan rituals and brow shaping, clients notice calmer redness and brighter skin tone in a single 50-minute session.',
      'Between salon visits, stick to lukewarm water, fragrance-free moisturizers, and non-comedogenic mineral sunscreens—and book a barrier-repair facial every 4 to 6 weeks to keep congestion away.',
    ],
    relatedServiceIds: ['facials', 'acne-treatments', 'tanning', 'eyebrow-shaping'],
  },
  {
    id: 'bridal-mehandi-timeline-bengaluru',
    slug: 'bridal-makeup-mehandi-timeline-electronic-city',
    title: 'The Complete Bridal, Mehandi & Wedding Prep Timeline',
    category: 'Bridal & Mehandi',
    publishedDate: 'November 2026',
    readTime: '5 min read',
    author: 'Kavya Rao · Bridal Art Director, Eclipz',
    localDiscoveryTag: 'Doddathoguru · Bengaluru 560100 Weddings',
    image: '/images/eclipz-bridal-mehandi-makeup.jpg',
    imageName: 'eclipz-bridal-mehandi-makeup.jpg',
    imageAlt:
      'Bridal mehandi henna artistry and traditional wedding makeup preparation at Eclipz Salon Bengaluru',
    excerpt:
      'From organic Sojat mehandi stain timing to acrylic nails, eyelash extensions, and trial HD bridal makeup—sequence your wedding prep without last-minute stress.',
    tips: [
      'Schedule body waxing and manicure/pedicure 3–4 days prior to your mehandi ceremony.',
      'Apply fresh organic mehandi 48 hours before the wedding so the stain oxidizes to deep maroon.',
      'Book eyelash extensions and acrylic nails 2 days ahead of muhurtham styling.',
    ],
    body: [
      'A radiant wedding look depends on calm sequencing rather than rushing everything onto wedding morning. Whether your celebration is near Electronic City, Koramangala, or South Bengaluru, spacing each treatment allows skin, nails, and henna to settle naturally.',
      'Three weeks prior, start your customized pre-bridal facial and hair conditioning plan so foundation sits seamlessly like second skin. Four days before, complete body waxing, Brazilian waxing, and spa massage to unwind.',
      'Forty-eight hours before the ceremony, our bridal studio applies chemical-free Rajasthani mehandi alongside sculpted acrylic nails and soft silk eyelash extensions—leaving wedding morning solely for relaxed hairstyling, saree draping, and HD bridal make-up.',
    ],
    relatedServiceIds: [
      'bridal-services',
      'mehandi',
      'wedding-event-preparation',
      'acrylic-nails',
    ],
  },
  {
    id: 'unisex-hair-care-blow-dry-guide',
    slug: 'unisex-haircut-conditioning-blow-dry-electronic-city',
    title: 'Men & Women’s Hair Care: Mastering Hard-Water Recovery',
    category: 'Hair & Grooming',
    publishedDate: 'November 2026',
    readTime: '4 min read',
    author: 'Arjun Shetty · Senior Hair Stylist, Eclipz',
    localDiscoveryTag: 'Family Salon & Spa · Neeladri & Phase I',
    image: '/images/eclipz-salon-styling-chairs-electronic-city.webp',
    imageName: 'eclipz-salon-styling-chairs-electronic-city.webp',
    imageAlt:
      'Eclipz Family Salon styling floor with mirrors and leather chairs in Doddathoguru, Electronic City',
    excerpt:
      'Electronic City borewell and hard water can leave hair dull and frizzy. Learn how chelating shampoo & conditioning, precision cuts, and wooden-comb detangling revive shine.',
    tips: [
      'Detangle damp hair gently with a wide-tooth wooden comb to prevent breakage.',
      'Schedule a clarifying shampoo & deep protein conditioning ritual every 3 weeks.',
      'Ask for dry-cut texturizing so your haircut holds its silhouette between busy workweeks.',
    ],
    body: [
      'One of the top concerns guests bring to our chairs in Doddathoguru is sudden frizz and scalp dryness caused by mineral-heavy local water. Even the best home shampoo struggles when calcium buildup coats the hair shaft.',
      'At Eclipz, every haircut, blow dry, and hair extension blend begins with a mineral-removing scalp cleanse and cold-pressed conditioning mask. For men, we pair tailored scissor fades with hot-towel straight-razor shaving and soothing sandalwood hydration.',
      'Whether you need an effortless daily cut before heading to work in Electronic City Phase I or glossy volume for a weekend dinner, healthy hair starts at the cuticle.',
    ],
    relatedServiceIds: ['haircut', 'blow-dry', 'shampoo-conditioning', 'shaving'],
  },
  {
    id: 'spa-recovery-desk-professionals',
    slug: 'deep-tissue-massage-spa-electronic-city-professionals',
    title: 'De-Stressing After Tech-Park Hours: Spa & Nail Self-Care',
    category: 'Spa & Wellness',
    publishedDate: 'October 2026',
    readTime: '3 min read',
    author: 'Meera Krishnan · Spa Lead, Eclipz',
    localDiscoveryTag: 'Local Discovery · MSRK Complex, Doddathoguru',
    image: '/images/eclipz-spa-bridal-suite-doddathoguru.webp',
    imageName: 'eclipz-spa-bridal-suite-doddathoguru.webp',
    imageAlt:
      'Private spa sanctuary room with folded swan towels inside Eclipz Family Salon and Spa Doddathoguru',
    excerpt:
      'Hours at a laptop lock tension into your shoulders, neck, and wrists. Discover how a 60-minute deep-tissue massage and botanical pedicure reset your week right in Doddathoguru.',
    tips: [
      'Target upper-trapezius knots with warm aromatherapy oil deep-tissue massage.',
      'Pair reflexology pedicures with cuticle-nourishing manicures for complete weekend recovery.',
      'Evening slots until 9:00 PM make post-work relaxation effortless without crossing city traffic.',
    ],
    body: [
      'You should not have to drive across Bengaluru traffic just to find a serene, hygienic spa sanctuary. Located right above Four Points Super Market on Doddathoguru Main Road, Eclipz offers quiet private therapy suites designed for deep calm.',
      'Our therapists combine focused neck-and-shoulder myofascial release with warm lavender or eucalyptus oils, followed by unhurried manicure and pedicure grooming.',
      'Reserve an evening or weekend slot effortlessly—or coordinate back-to-back family appointments in seconds.',
    ],
    relatedServiceIds: ['spa-services', 'massage', 'manicure', 'pedicure'],
  },
];

export const ELECTRONIC_CITY_LANDMARKS = [
  {
    id: 'infosys-gate',
    label: 'Infosys Gate · Phase I',
  },
  {
    id: 'wipro-gate',
    label: 'Wipro Gate · Doddathoguru',
  },
  {
    id: 'konappana-metro',
    label: 'Konappana Agrahara Metro',
  },
  {
    id: 'neeladri-road',
    label: 'Neeladri Road Circle',
  },
];

export type FaqCategory =
  | 'All'
  | 'Parking & Walk-Ins'
  | 'Bridal & Skin'
  | 'Hair Aftercare';

export interface SalonFaq {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
  quickHighlights: string[];
}

export const SALON_FAQS: SalonFaq[] = [
  {
    id: 'parking-access-doddathoguru',
    category: 'Parking & Walk-Ins',
    question:
      'Is two-wheeler or car parking available near Eclipz Family Salon & Spa in Doddathoguru?',
    answer:
      'Yes. We are located inside MSRK Complex, 96/3, right above Four Points Super Market on Doddathoguru Main Road in Electronic City Phase I. Convenient two-wheeler and street-level car parking bays sit directly alongside the Four Points Super Market frontage, with easy cab and auto drop-off right at the complex entrance—4 to 9 minutes from Wipro Gate, Infosys Gate, Neeladri Road, and Konappana Agrahara Metro.',
    quickHighlights: [
      'Above Four Points Super Market, MSRK Complex',
      'Two-wheeler & car parking bays nearby',
      '4–9 min from Infosys Gate & Wipro Gate',
    ],
  },
  {
    id: 'walk-ins-vs-appointments',
    category: 'Parking & Walk-Ins',
    question:
      'Do you accept walk-ins, or should I book an appointment ahead of time?',
    answer:
      'Walk-ins are warmly welcomed every day between 9:30 AM and 9:00 PM for quick haircuts, eyebrow threading, beard trims, shaving, and blow drys. For weekend slots, evening spa massages, facials, Nanoplasty, hair botox, or to request senior stylists like Wasim, Bhagwati, or Ajay without any wait, we recommend reserving online or calling 096866 66677.',
    quickHighlights: [
      'Open daily · 9:30 AM to 9:00 PM',
      'Walk-ins welcome for cuts & grooming',
      'Pre-booking advised for weekends & spa suites',
    ],
  },
  {
    id: 'bridal-consultation-timeline',
    category: 'Bridal & Skin',
    question:
      'How do bridal consultation bookings, make-up trials, and organic mehandi timelines work?',
    answer:
      'We suggest booking your complimentary bridal consultation at least 3 to 4 weeks before your wedding or reception so Kavya and our bridal team can assess skin type, saree/lehenga draping style, and hair extensions. Pre-bridal facials begin 3 weeks prior, body waxing and mani-pedi sit 3–4 days prior, chemical-free Rajasthani Sojat mehandi is applied 48 hours before for a rich maroon stain, and acrylic nails or silk eyelash extensions are completed 2 days ahead—leaving muhurtham morning relaxed for HD or Airbrush bridal make-up.',
    quickHighlights: [
      'Book consultation 3–4 weeks ahead',
      'HD & Airbrush trials + saree draping',
      'Sojat organic mehandi 48 hrs before wedding',
    ],
  },
  {
    id: 'nanoplasty-botox-aftercare',
    category: 'Hair Aftercare',
    question:
      'What aftercare should I follow after Nanoplasty, Hair Botox, Smoothing, or Global Hair Colour?',
    answer:
      'To lock in salon shine after Nanoplasty, Hair Botox, or smoothing, avoid washing your hair, tying tight ponytails, or tucking hair behind your ears for the first 48–72 hours (exact timing is confirmed by Wasim or Bhagwati based on the formula used). Always switch to a sulfate-free, paraben-free shampoo and deep moisture conditioner, rinse with lukewarm or cool water to counter Electronic City hard water, detangle gently with a wide-tooth wooden comb, and apply heat-protectant serum before blow-drying.',
    quickHighlights: [
      'Wait 48–72 hrs before first wash (formula dependent)',
      'Use sulfate-free shampoo & wide-tooth wooden comb',
      'Lukewarm/cool rinse protects against hard-water frizz',
    ],
  },
  {
    id: 'hard-water-hair-recovery',
    category: 'Hair Aftercare',
    question:
      'My hair feels dry from Electronic City borewell water—how often should I book a Hair Spa or conditioning ritual?',
    answer:
      'Mineral-rich local water leaves calcium deposits on the cuticle that cause dullness and tangling. Scheduling a chelating shampoo cleanse and deep keratin hair spa every 3 to 4 weeks removes buildup while restoring softness. Our stylists also recommend trimming split ends every 8–10 weeks and using a cold-pressed leave-in serum.',
    quickHighlights: [
      'Chelating hair spa every 3–4 weeks',
      'Trim split ends every 8–10 weeks',
      'Tailored for Electronic City hard water',
    ],
  },
  {
    id: 'hygiene-and-private-suites',
    category: 'Bridal & Skin',
    question:
      'What hygiene standards and privacy options are followed for waxing, facials, and family visits?',
    answer:
      'Eclipz maintains hospital-grade cleanliness across unisex styling floors and private spa & bridal rooms. Metal tools, combs, and scissors pass through UV sterilization cabinets between every client, single-use disposable spatulas are used for all Rica liposoluble and Brazilian waxing, and fresh linens wrap our spa and pedicure stations.',
    quickHighlights: [
      'UV-sanitized combs, shears & manicure tools',
      '100% single-use waxing spatulas',
      'Private doors-closed suites for spa & Brazilian waxing',
    ],
  },
  {
    id: 'stylist-request-and-pricing',
    category: 'Parking & Walk-Ins',
    question:
      'Can I request a specific stylist (Wasim, Bhagwati, or Ajay) and confirm final pricing before a service starts?',
    answer:
      'Yes! Mention your preferred specialist in the booking notes or when calling 096866 66677. Our treatment menu lists transparent starting prices, and for length-dependent treatments like Nanoplasty, Hair Botox, Hair Extensions, or Global Hair Colour, your stylist performs a 5-minute strand assessment and confirms exact pricing before starting. We accept UPI, debit/credit cards, and cash.',
    quickHighlights: [
      'Request Wasim, Bhagwati, Ajay, Priya, or Kavya',
      'Upfront pricing assessment before hair chemistry',
      'UPI, cards & cash accepted at reception',
    ],
  },
];

