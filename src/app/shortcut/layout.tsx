import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { cookies } from 'next/headers'
import { COOKIE, readSession } from '@/lib/shortcut-access'
import { LockScreen } from './_app/Lock'

/**
 * /shortcut: English Shortcut (150 MAD), the stand-alone 30-day speaking challenge. A full-screen app outside the
 * site's header and footer, kept out of search engines while it is tested.
 */
export const metadata: Metadata = {
  title: 'English Shortcut · تحدّي 30 يومًا للتحدّث',
  description: 'ثلاثون يومًا: استمع، تكلّم بصوتك، والعب. 150 جملة من حياتك اليومية.',
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export const dynamic = 'force-dynamic'

/** The whole app sits behind the lock screen: without a valid cookie (phone + code) nothing of it is rendered. */
export default function Layout({ children }: { children: ReactNode }) {
  const unlocked = !!readSession(cookies().get(COOKIE)?.value)
  return (
    <div dir="rtl">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap" />
      {unlocked ? children : <LockScreen />}
    </div>
  )
}
