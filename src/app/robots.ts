import { MetadataRoute } from 'next'

/**
 * Robots.txt Generator
 * Generates robots.txt for SEO
 * Requirements: 11.1
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/admin/'],
    },
    sitemap: 'https://example.com/sitemap.xml',
  }
}