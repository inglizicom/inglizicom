import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import RevealOnScroll from '@/components/site/RevealOnScroll'

/**
 * /lakaart: the LA KAART funnel. A stand-alone page, outside the site's header, footer and navigation, so a visitor
 * from an ad has one road: pain, what they need to know, the demo, the offer. It takes the site's paper look
 * (.site-theme) and fonts, and stays out of search engines so it is reached only from the ads and links we place.
 */
export const metadata: Metadata = {
  title: 'LA KAART ENGLISH: اقرأ، اسمع، وتكلّم في الوقت نفسه',
  description: 'ثلاثة كتب مطبوعة وكتاب تفاعلي وصفحة تدريب، لتتعلّم الإنجليزية من الصفر بالقراءة والسمع والنطق معًا.',
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export default function FunnelLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-theme" dir="rtl">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap" />
      {children}
      <RevealOnScroll />
    </div>
  )
}
