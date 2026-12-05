import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { APP_CSS } from '../viiza/_app/styles'

/**
 * English Shortcut (/challenge): the 30-day speaking challenge, full screen
 * like the interactive books. A demo of Day 1 for now, so it stays out of
 * search engines.
 */

export const metadata: Metadata = {
  title: 'English Shortcut · 30 days to start speaking',
  description: 'The 30-day speaking challenge: listen, shadow and record, one short session a day.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export default function ChallengeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: APP_CSS }} />
      {children}
    </>
  )
}
