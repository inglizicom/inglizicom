import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import RevealOnScroll from '@/components/site/RevealOnScroll'

/**
 * /piirmi-english: the PIIRMI funnel (the interactive app itself is /piirmi). Stand-alone like /lakaart: one road
 * from the ad to the order, no site header, kept out of search engines.
 */
export const metadata: Metadata = {
  title: 'PIIRMI ENGLISH: دوّز البيرمي… بالإنجليزية',
  description: '19 موقفًا من الحياة اليومية: المقهى، الصيدلية، الطاكسي، الفندق، البنك… ثلاثة كتب وكتاب تفاعلي وصوت في كل صفحة.',
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#1F2A5C', width: 'device-width', initialScale: 1 }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site-theme" dir="rtl">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap" />
      {children}
      <RevealOnScroll />
    </div>
  )
}
