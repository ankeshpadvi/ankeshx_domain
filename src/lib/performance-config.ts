/**
 * ⚡ PERFORMANCE OPTIMIZATION CONFIGURATION
 * Core Web Vitals optimization for perfect SEO scores
 */

// Next.js Image Optimization Config
export const imageConfig = {
  domains: [
    'ankeshx.com',
    'cdn.ankeshx.com',
    // Add your CDN domains
  ],
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
}

// Font Optimization
export const fontConfig = {
  // Use next/font for automatic font optimization
  // Already implemented with Inter font in layout.tsx
  subsets: ['latin'],
  display: 'swap',
  preload: true,
}

// CSS Optimization
export const cssOptimization = {
  // Inline critical CSS
  inlineCriticalCss: true,
  // Remove unused CSS
  removeUnusedCss: true,
  // Minify CSS
  minify: true,
}

// JavaScript Optimization
export const jsOptimization = {
  // Code splitting enabled by default in Next.js
  // Dynamic imports for heavy components
  dynamicImports: [
    'chart.js',
    'react-big-calendar',
    // Add other heavy libraries
  ],
  // Tree shaking enabled by default
  treeShaking: true,
}

// Caching Strategy
export const cachingStrategy = {
  // Static assets cache (1 year)
  staticAssets: 'public, max-age=31536000, immutable',
  // API responses (5 minutes)
  apiResponses: 'public, max-age=300, s-maxage=600, stale-while-revalidate=86400',
  // HTML pages (1 hour, revalidate)
  htmlPages: 'public, max-age=3600, s-maxage=7200, stale-while-revalidate=86400',
  // Images (1 month)
  images: 'public, max-age=2592000, immutable',
}

// Compression Config
export const compressionConfig = {
  gzip: true,
  brotli: true,
  threshold: 1024, // Only compress files > 1KB
}

// Lazy Loading Strategy
export const lazyLoadingConfig = {
  // Images
  images: {
    loading: 'lazy',
    placeholder: 'blur',
  },
  // Components
  components: [
    'PricingDashboard',
    'AdminPanel',
    'Analytics',
    // Add heavy components
  ],
}

// Preload Critical Resources
export const preloadResources = [
  // Critical CSS
  { rel: 'preload', href: '/styles/critical.css', as: 'style' },
  // Critical fonts
  { rel: 'preload', href: '/fonts/inter-var.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  // Critical images
  { rel: 'preload', href: '/logo.webp', as: 'image' },
]

// Service Worker Config (for PWA and offline support)
export const serviceWorkerConfig = {
  enabled: true,
  scope: '/',
  // Cache strategies
  strategies: {
    // Cache first (for static assets)
    cacheFirst: ['/images/', '/fonts/', '/icons/'],
    // Network first (for API calls)
    networkFirst: ['/api/'],
    // Stale while revalidate (for pages)
    staleWhileRevalidate: ['/'],
  },
}

// Performance Budget
export const performanceBudget = {
  // Max bundle size
  maxBundleSize: 200, // KB
  // Max image size
  maxImageSize: 100, // KB
  // Max total page size
  maxPageSize: 1000, // KB
  // Target Core Web Vitals
  targetMetrics: {
    // Largest Contentful Paint
    LCP: 2500, // ms
    // First Input Delay
    FID: 100, // ms
    // Cumulative Layout Shift
    CLS: 0.1,
    // First Contentful Paint
    FCP: 1800, // ms
    // Time to Interactive
    TTI: 3800, // ms
    // Total Blocking Time
    TBT: 200, // ms
  },
}

// CDN Configuration
export const cdnConfig = {
  // Use CDN for static assets
  staticAssets: 'https://cdn.ankeshx.com',
  // Use CDN for images
  images: 'https://images.ankeshx.com',
  // Use CDN for videos
  videos: 'https://videos.ankeshx.com',
}

// Resource Hints
export const resourceHints = {
  // DNS prefetch for external domains
  dnsPrefetch: [
    'https://fonts.googleapis.com',
    'https://www.google-analytics.com',
    'https://cdn.jsdelivr.net',
  ],
  // Preconnect for critical third-party origins
  preconnect: [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
  ],
  // Prefetch for likely next pages
  prefetch: [
    '/search',
    '/cart',
    '/checkout',
  ],
  // Prerender for high-probability next pages
  prerender: [
    // Add pages users are very likely to visit next
  ],
}

// Database Query Optimization
export const dbOptimization = {
  // Connection pooling
  connectionPool: {
    min: 2,
    max: 10,
  },
  // Query timeout
  queryTimeout: 5000, // ms
  // Enable query logging in development
  logging: process.env.NODE_ENV === 'development',
  // Use indexes
  indexes: [
    'Domain.name',
    'Domain.tld',
    'Domain.price',
    'User.email',
    'Order.userId',
    'Order.status',
  ],
}

// API Optimization
export const apiOptimization = {
  // Rate limiting
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
  },
  // Response compression
  compression: true,
  // Enable CORS
  cors: {
    origin: ['https://ankeshx.com', 'https://www.ankeshx.com'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
  // Response caching
  cache: {
    ttl: 300, // 5 minutes
  },
}

// Third-Party Script Optimization
export const thirdPartyScripts = {
  // Google Analytics - Load after interactive
  googleAnalytics: {
    strategy: 'afterInteractive',
    src: 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX',
  },
  // Facebook Pixel - Load lazily
  facebookPixel: {
    strategy: 'lazyOnload',
  },
  // Live Chat - Load on user interaction
  liveChat: {
    strategy: 'lazyOnload',
    trigger: 'user_interaction',
  },
}

// Monitoring & Analytics
export const monitoringConfig = {
  // Web Vitals tracking
  webVitals: true,
  // Error tracking
  errorTracking: true,
  // Performance monitoring
  performanceMonitoring: true,
  // User analytics
  userAnalytics: true,
}
