import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

/**
 * /challenge: the front page of English Shortcut (page.tsx is searchable; the old day links under it only redirect
 * to the app at /shortcut).
 */

export const metadata: Metadata = {
  title: 'English Shortcut · 30 days to start speaking',
  description: 'The 30-day speaking challenge: words, five sentences and a conversation a day. Day 1 is free.',
}

export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export default function ChallengeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
