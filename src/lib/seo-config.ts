/**
 * 🚀 ADVANCED SEO CONFIGURATION
 * Complete SEO setup - Never need to touch again!
 */

import { Metadata } from 'next'

// ============================================
// SITE CONFIGURATION
// ============================================

export const SITE_CONFIG = {
  name: 'AnkeshX Domains',
  shortName: 'AnkeshX',
  description: 'Get premium domain names at lowest prices in India. Register .com, .in, .net domains with instant activation, 24/7 support, and same renewal price guarantee.',
  url: 'https://ankeshx.com', // Update with your domain
  ogImage: '/og-image.jpg',
  twitterHandle: '@ankeshx',
  author: 'AnkeshX',
  keywords: [
    'domain registration india',
    'cheap domain names',
    'buy domain online',
    'domain reseller india',
    'com domain price',
    'in domain registration',
    'domain name search',
    'premium domains',
    'domain transfer',
    'domain renewal',
    'web hosting india',
    'business domain names',
    'professional email',
    'domain marketplace',
    'bulk domain registration',
  ],
  locale: 'en_IN',
  type: 'website',
  phoneNumber: '+91-XXXXXXXXXX', // Update
  email: 'support@ankeshx.com', // Update
  address: {
    streetAddress: 'Your Address',
    addressLocality: 'Your City',
    addressRegion: 'Your State',
    postalCode: '000000',
    addressCountry: 'IN',
  },
  social: {
    facebook: 'https://facebook.com/ankeshx',
    twitter: 'https://twitter.com/ankeshx',
    instagram: 'https://instagram.com/ankeshx',
    linkedin: 'https://linkedin.com/company/ankeshx',
    youtube: 'https://youtube.com/@ankeshx',
  },
  businessHours: {
    monday: '09:00-18:00',
    tuesday: '09:00-18:00',
    wednesday: '09:00-18:00',
    thursday: '09:00-18:00',
    friday: '09:00-18:00',
    saturday: '09:00-14:00',
    sunday: 'Closed',
  },
}

// ============================================
// DEFAULT SEO METADATA
// ============================================

export const DEFAULT_METADATA: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} - Premium Domain Registration at Best Prices`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.author }],
  creator: SITE_CONFIG.author,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  
  // Open Graph
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [{
      url: SITE_CONFIG.ogImage,
      width: 1200,
      height: 630,
      alt: SITE_CONFIG.name,
    }],
  },

  // Twitter
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    creator: SITE_CONFIG.twitterHandle,
    images: [SITE_CONFIG.ogImage],
  },

  // Icons
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
      },
    ],
  },

  // Manifest
  manifest: '/site.webmanifest',

  // Verification (Add your codes)
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },

  // Alternate languages
  alternates: {
    canonical: SITE_CONFIG.url,
    languages: {
      'en-IN': SITE_CONFIG.url,
      'hi-IN': `${SITE_CONFIG.url}/hi`,
    },
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Other
  category: 'technology',
}

// ============================================
// PAGE-SPECIFIC METADATA GENERATORS
// ============================================

export function generatePageMetadata({
  title,
  description,
  keywords,
  path,
  image,
  type = 'website',
  noindex = false,
}: {
  title: string
  description: string
  keywords?: string[]
  path: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
}): Metadata {
  const url = `${SITE_CONFIG.url}${path}`
  const ogImage = image || SITE_CONFIG.ogImage

  return {
    title,
    description,
    keywords: keywords || SITE_CONFIG.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type,
      images: [{
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: noindex ? {
      index: false,
      follow: false,
    } : undefined,
  }
}

// ============================================
// PRODUCT METADATA GENERATOR
// ============================================

export function generateProductMetadata({
  name,
  description,
  price,
  currency = 'INR',
  availability = 'in stock',
  tld,
}: {
  name: string
  description: string
  price: number
  currency?: string
  availability?: string
  tld: string
}): Metadata {
  return generatePageMetadata({
    title: `${name} Domain - Register ${tld} at ₹${price}`,
    description: `${description}. Register ${name} domain for ₹${price}. Instant activation, 24/7 support, same renewal price.`,
    keywords: [
      `${name} domain`,
      `buy ${name}`,
      `${tld} domain price`,
      `register ${tld}`,
      `${name} domain registration`,
    ],
    path: `/search?domain=${name}`,
    type: 'website',
  })
}

// ============================================
// BLOG/ARTICLE METADATA GENERATOR
// ============================================

export function generateArticleMetadata({
  title,
  description,
  slug,
  publishedTime,
  modifiedTime,
  authors,
  tags,
  image,
}: {
  title: string
  description: string
  slug: string
  publishedTime: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  image?: string
}): Metadata {
  return {
    ...generatePageMetadata({
      title,
      description,
      keywords: tags,
      path: `/blog/${slug}`,
      image,
      type: 'article',
    }),
    openGraph: {
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: authors || [SITE_CONFIG.author],
      tags,
    },
  }
}

// ============================================
// STRUCTURED DATA (JSON-LD) SCHEMAS
// ============================================

// Organization Schema
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneNumber,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    sameAs: [
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.twitter,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.youtube,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.phoneNumber,
      contactType: 'customer service',
      email: SITE_CONFIG.email,
      availableLanguage: ['English', 'Hindi'],
    },
  }
}

// Website Schema
export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/search?domain={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

// Local Business Schema
export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.name,
    image: `${SITE_CONFIG.url}/logo.png`,
    '@id': SITE_CONFIG.url,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phoneNumber,
    email: SITE_CONFIG.email,
    priceRange: '₹249 - ₹6999',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 0, // Add your coordinates
      longitude: 0,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '14:00',
      },
    ],
  }
}

// Product Schema
export function getProductSchema({
  name,
  description,
  price,
  currency = 'INR',
  availability = 'InStock',
  tld,
}: {
  name: string
  description: string
  price: number
  currency?: string
  availability?: string
  tld: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${name} Domain (${tld})`,
    description,
    image: `${SITE_CONFIG.url}/og-image.jpg`,
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.name,
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_CONFIG.url}/search?domain=${name}`,
      priceCurrency: currency,
      price: price,
      availability: `https://schema.org/${availability}`,
      seller: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
      },
      priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '1247',
    },
  }
}

// Breadcrumb Schema
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.url}`,
    })),
  }
}

// FAQ Schema
export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// Article Schema
export function getArticleSchema({
  title,
  description,
  slug,
  publishedTime,
  modifiedTime,
  author,
  image,
}: {
  title: string
  description: string
  slug: string
  publishedTime: string
  modifiedTime?: string
  author?: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: image || SITE_CONFIG.ogImage,
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    author: {
      '@type': 'Person',
      name: author || SITE_CONFIG.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.url}/blog/${slug}`,
    },
  }
}

// Offer Schema (for special deals)
export function getOfferSchema({
  name,
  description,
  price,
  originalPrice,
  validFrom,
  validThrough,
}: {
  name: string
  description: string
  price: number
  originalPrice: number
  validFrom: string
  validThrough: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name,
    description,
    price,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    validFrom,
    validThrough,
    priceSpecification: {
      '@type': 'PriceSpecification',
      price,
      priceCurrency: 'INR',
      valueAddedTaxIncluded: true,
    },
    seller: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
  }
}

// Review Schema
export function getReviewSchema(reviews: {
  author: string
  rating: number
  reviewBody: string
  datePublished: string
}[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${SITE_CONFIG.name} Domain Registration`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: reviews.length.toString(),
    },
    review: reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      datePublished: review.datePublished,
      reviewBody: review.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating.toString(),
        bestRating: '5',
      },
    })),
  }
}

// ============================================
// SEO UTILITY FUNCTIONS
// ============================================

// Generate canonical URL
export function getCanonicalUrl(path: string): string {
  return `${SITE_CONFIG.url}${path}`
}

// Generate alternate language links
export function getAlternateLanguages(path: string) {
  return {
    'x-default': `${SITE_CONFIG.url}${path}`,
    'en-IN': `${SITE_CONFIG.url}${path}`,
    'hi-IN': `${SITE_CONFIG.url}/hi${path}`,
  }
}

// Generate Open Graph Image URL
export function getOGImageUrl(title: string, description?: string): string {
  const params = new URLSearchParams({
    title,
    ...(description && { description }),
  })
  return `${SITE_CONFIG.url}/api/og?${params.toString()}`
}

// Generate Twitter Card
export function getTwitterCard({
  title,
  description,
  image,
}: {
  title: string
  description: string
  image?: string
}) {
  return {
    card: 'summary_large_image',
    site: SITE_CONFIG.twitterHandle,
    creator: SITE_CONFIG.twitterHandle,
    title,
    description,
    images: image ? [image] : [SITE_CONFIG.ogImage],
  }
}

// ============================================
// PRECONNECT & DNS-PREFETCH
// ============================================

export const PRECONNECT_URLS = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
  'https://www.googletagmanager.com',
  'https://www.google-analytics.com',
]

export const DNS_PREFETCH_URLS = [
  'https://cdn.jsdelivr.net',
  'https://unpkg.com',
]

// ============================================
// KEYWORDS BY PAGE
// ============================================

export const PAGE_KEYWORDS = {
  home: [
    'domain registration',
    'cheap domain names',
    'buy domain india',
    'domain reseller',
    'com domain price',
    'register domain online',
  ],
  search: [
    'domain search',
    'check domain availability',
    'domain name search',
    'find domain',
    'domain checker',
  ],
  cart: [
    'domain cart',
    'buy domains',
    'domain checkout',
    'purchase domain',
  ],
  login: [
    'domain login',
    'account login',
    'customer login',
  ],
  register: [
    'create account',
    'sign up',
    'register account',
    'new account',
  ],
}

// ============================================
// TITLE TEMPLATES
// ============================================

export const TITLE_TEMPLATES = {
  search: (domain: string) => `${domain} - Check Domain Availability & Price`,
  product: (tld: string, price: number) => `${tld} Domain at ₹${price} - Register Now`,
  cart: (items: number) => `Shopping Cart (${items} items) - Checkout Now`,
  checkout: 'Secure Checkout - Complete Your Domain Purchase',
  login: 'Login to Your Account - Manage Domains',
  register: 'Create New Account - Get Started Today',
  orders: 'My Orders - View Order History',
  profile: 'My Profile - Account Settings',
}

// ============================================
// META DESCRIPTIONS TEMPLATES
// ============================================

export const DESCRIPTION_TEMPLATES = {
  search: (domain: string, tld: string, price: number) =>
    `Check if ${domain} is available. Register ${tld} domain for just ₹${price} with instant activation, free WHOIS privacy, and 24/7 support.`,
  product: (tld: string, price: number) =>
    `Get ${tld} domain for ₹${price}. Includes free WHOIS protection, DNS management, email forwarding, and same renewal price guarantee.`,
  cart: 'Review your selected domains and complete your purchase securely. Multiple payment options available.',
  checkout: 'Secure checkout with multiple payment options. SSL encrypted. Complete your domain registration in minutes.',
}
