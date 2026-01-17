import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/seo-config'

// Dynamic sitemap generator
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/register`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ]

  // Popular TLDs (for SEO landing pages)
  const popularTLDs = [
    'com', 'net', 'org', 'in', 'co', 'io', 'ai', 'dev', 'app', 'tech',
    'online', 'store', 'shop', 'site', 'website', 'xyz', 'info', 'me', 'biz', 'pro'
  ]

  const tldPages = popularTLDs.map((tld) => ({
    url: `${baseUrl}/domains/${tld}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  // TODO: Add dynamic pages from database
  // Example: blog posts, featured domains, etc.
  // const blogPosts = await prisma.blogPost.findMany({
  //   where: { published: true },
  //   select: { slug: true, updatedAt: true },
  // })
  // const blogPages = blogPosts.map((post) => ({
  //   url: `${baseUrl}/blog/${post.slug}`,
  //   lastModified: post.updatedAt,
  //   changeFrequency: 'monthly' as const,
  //   priority: 0.7,
  // }))

  return [
    ...staticPages,
    ...tldPages,
    // ...blogPages, // Add when blog is implemented
  ]
}
