import type { Metadata } from 'next'
import type { ReactNode } from 'react'

/** /free is a client page, so its search title and address live here. */
export const metadata: Metadata = {
  title: 'ابدأ مجانًا: اسمع الإنجليزية وردّدها',
  description: 'جمل جاهزة تسمعها وترددها، مجانًا، ثم تصلك البقية على الصفحة نفسها.',
  alternates: { canonical: 'https://www.inglizi.com/free' },
}

export default function FreeLayout({ children }: { children: ReactNode }) {
  return children
}
