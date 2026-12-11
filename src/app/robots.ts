import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/sales/', '/crm-login', '/student-space', '/teacher$', '/teacher/', '/private/', '/api/'],
      },
    ],
    sitemap: 'https://www.inglizi.com/sitemap.xml',
  }
}
