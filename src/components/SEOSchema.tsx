/**
 * 🎯 SEO Component - Reusable Schema Markup Component
 * Use this component to add structured data to any page
 */

import React from 'react'

interface SEOSchemaProps {
  schema: any
}

export function SEOSchema({ schema }: SEOSchemaProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// Breadcrumb Component
interface BreadcrumbItem {
  name: string
  url: string
}

export function SEOBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return <SEOSchema schema={schema} />
}

// Product Schema Component
interface ProductSchemaProps {
  name: string
  description: string
  price: number
  currency?: string
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder'
  image?: string
  brand?: string
  rating?: number
  reviewCount?: number
}

export function SEOProduct({
  name,
  description,
  price,
  currency = 'INR',
  availability = 'InStock',
  image,
  brand = 'AnkeshX',
  rating = 4.8,
  reviewCount = 1247,
}: ProductSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: image || '/og-image.jpg',
    brand: {
      '@type': 'Brand',
      name: brand,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: currency,
      price: price,
      availability: `https://schema.org/${availability}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating.toString(),
      reviewCount: reviewCount.toString(),
    },
  }

  return <SEOSchema schema={schema} />
}

// FAQ Schema Component
interface FAQItem {
  question: string
  answer: string
}

export function SEOFAQ({ items }: { items: FAQItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return <SEOSchema schema={schema} />
}

// Article Schema Component
interface ArticleSchemaProps {
  title: string
  description: string
  url: string
  image?: string
  publishedTime: string
  modifiedTime?: string
  author?: string
}

export function SEOArticle({
  title,
  description,
  url,
  image,
  publishedTime,
  modifiedTime,
  author = 'AnkeshX',
}: ArticleSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: image || '/og-image.jpg',
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'AnkeshX',
      logo: {
        '@type': 'ImageObject',
        url: '/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  }

  return <SEOSchema schema={schema} />
}

// Review Schema Component
interface ReviewItem {
  author: string
  rating: number
  reviewBody: string
  datePublished: string
}

export function SEOReviews({
  productName,
  reviews,
}: {
  productName: string
  reviews: ReviewItem[]
}) {
  const avgRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productName,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating.toFixed(1),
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

  return <SEOSchema schema={schema} />
}

// Offer Schema Component
interface OfferSchemaProps {
  name: string
  description: string
  price: number
  originalPrice?: number
  validFrom: string
  validThrough: string
  currency?: string
}

export function SEOOffer({
  name,
  description,
  price,
  originalPrice,
  validFrom,
  validThrough,
  currency = 'INR',
}: OfferSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name,
    description,
    price,
    priceCurrency: currency,
    availability: 'https://schema.org/InStock',
    validFrom,
    validThrough,
    ...(originalPrice && {
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: originalPrice,
        priceCurrency: currency,
      },
    }),
  }

  return <SEOSchema schema={schema} />
}

// Event Schema Component
interface EventSchemaProps {
  name: string
  description: string
  startDate: string
  endDate?: string
  location?: string
  image?: string
}

export function SEOEvent({
  name,
  description,
  startDate,
  endDate,
  location,
  image,
}: EventSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name,
    description,
    startDate,
    ...(endDate && { endDate }),
    ...(location && {
      location: {
        '@type': 'Place',
        name: location,
      },
    }),
    image: image || '/og-image.jpg',
    organizer: {
      '@type': 'Organization',
      name: 'AnkeshX',
    },
  }

  return <SEOSchema schema={schema} />
}
