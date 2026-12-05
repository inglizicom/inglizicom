import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { APP_CSS } from '../viiza/_app/styles'

/**
 * MOSSAFIR interactive (/mossafir): the conversation Student's Book (B1) as
 * an app, full screen on a phone or a desktop, outside the site's header and
 * footer. Paid and behind a sign-in, so it stays out of search engines.
 */

export const metadata: Metadata = {
  title: 'MOSSAFIR ENGLISH · Interactive book',
  description: 'MOSSAFIR ENGLISH, interactive: conversation and functional English at B1. Hear every line, take a role, debate and speak.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#0E1240', width: 'device-width', initialScale: 1 }

export default function MossafirLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: APP_CSS }} />
      {children}
    </>
  )
}
