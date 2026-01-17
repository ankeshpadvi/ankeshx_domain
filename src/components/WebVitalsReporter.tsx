/**
 * ⚡ Web Vitals Reporter
 * Track Core Web Vitals for SEO performance monitoring
 */

'use client'

import { useEffect } from 'react'
import { useReportWebVitals } from 'next/web-vitals'

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log({
        name: metric.name,
        value: metric.value,
        rating: metric.rating,
        delta: metric.delta,
      })
    }

    // Send to analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', metric.name, {
        value: Math.round(metric.value),
        event_label: metric.id,
        non_interaction: true,
      })
    }

    // Send to custom analytics endpoint
    // fetch('/api/analytics/vitals', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     name: metric.name,
    //     value: metric.value,
    //     rating: metric.rating,
    //     delta: metric.delta,
    //     id: metric.id,
    //   }),
    // })
  })

  // Track page views
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'page_view', {
        page_path: window.location.pathname,
      })
    }
  }, [])

  return null
}

// Export individual metric handlers
export function reportCLS(metric: any) {
  console.log('Cumulative Layout Shift:', metric.value)
  // Send to analytics
}

export function reportFID(metric: any) {
  console.log('First Input Delay:', metric.value)
  // Send to analytics
}

export function reportFCP(metric: any) {
  console.log('First Contentful Paint:', metric.value)
  // Send to analytics
}

export function reportLCP(metric: any) {
  console.log('Largest Contentful Paint:', metric.value)
  // Send to analytics
}

export function reportTTFB(metric: any) {
  console.log('Time to First Byte:', metric.value)
  // Send to analytics
}

export function reportINP(metric: any) {
  console.log('Interaction to Next Paint:', metric.value)
  // Send to analytics
}
