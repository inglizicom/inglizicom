import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { APP_CSS } from '../viiza/_app/styles'

/**
 * LA KAART interactive (/lakart): the Level 1 book (A0 → A1) as an app,
 * full screen on a phone or a desktop, outside the site's header and footer.
 * Paid and behind a sign-in, so it stays out of search engines.
 */

export const metadata: Metadata = {
  title: 'LA KAART ENGLISH · Interactive book',
  description: 'The LA KAART ENGLISH Level 1 book, interactive: tap any sentence to hear it, answer the exercises, play the games.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export default function LakartLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: APP_CSS }} />
      {children}
    </>
  )
}
