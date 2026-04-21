import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://sendany.app'
  const now = new Date()

  const pages = [
    { url: '/', priority: 1.0 },
    { url: '/how-it-works', priority: 0.8 },
    { url: '/security', priority: 0.7 },
    { url: '/faq', priority: 0.7 },
    { url: '/about', priority: 0.6 },
    { url: '/pricing', priority: 0.6 },
    { url: '/blog', priority: 0.6 },
    { url: '/privacy', priority: 0.4 },
    { url: '/terms', priority: 0.4 },
    { url: '/status', priority: 0.3 },
  ]

  return pages.map(({ url, priority }) => ({
    url: `${base}${url}`,
    lastModified: now,
    changeFrequency: url === '/' ? 'weekly' : 'monthly',
    priority,
  }))
}
