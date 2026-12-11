import type { Metadata } from 'next'
import type { ReactNode } from 'react'

/** The support pages are client components, so their title lives here. They are a signed-in student's messages:
    kept out of search results. */
export const metadata: Metadata = {
  title: 'الدعم والمراسلة',
  robots: { index: false, follow: false },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
