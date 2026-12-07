import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { APP_CSS } from '../viiza/_app/styles'
import { PIIRMI_VARS } from './_app/theme'

/**
 * PIIRMI interactive (/piirmi): the everyday textbook (A1 → A2) as an app,
 * full screen on a phone or a desktop, outside the site's header and footer.
 * Paid and behind a sign-in, so it stays out of search engines.
 */

export const metadata: Metadata = {
  title: 'PIIRMI ENGLISH · Interactive book',
  description: 'The PIIRMI ENGLISH everyday book, interactive: tap any sentence to hear it, practise the answers, play the games.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#1F2A5C', width: 'device-width', initialScale: 1 }

/**
 * PIIRMI's palette: the mascot's, blue #1F2A5C and mustard #E0A11A, burgundy #7A1F2C now and then, on cream and beige (see theme.ts).
 * The shared pieces (kit.tsx V) take these through --k-* variables.
 */
const PALETTE = `:root{${Object.entries(PIIRMI_VARS).map(([k, v]) => `${k}:${v}`).join(';')}}`

export default function PiirmiLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PALETTE + APP_CSS }} />
      {children}
    </>
  )
}
