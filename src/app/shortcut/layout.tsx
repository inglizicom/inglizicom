import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

/**
 * /shortcut: English Shortcut (200 MAD), the stand-alone 30-day speaking challenge. A full-screen app outside the
 * site's header and footer, kept out of search engines (its public front page is /challenge). Day 1 is free and
 * opens without a token; the dashboard and days 2–30 sit behind the lock screen (`gate.tsx`).
 */
export const metadata: Metadata = {
  title: 'English Shortcut · تحدّي 30 يومًا للتحدّث',
  description: 'ثلاثون يومًا: استمع، تكلّم بصوتك، والعب. 150 جملة من حياتك اليومية. اليوم الأول مجاني.',
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export const dynamic = 'force-dynamic'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div dir="rtl">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap" />
      {children}
    </div>
  )
}
