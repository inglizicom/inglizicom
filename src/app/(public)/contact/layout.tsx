import type { Metadata } from 'next'
import type { ReactNode } from 'react'

/** The contact page is a client component, so its title and canonical link live here. */
export const metadata: Metadata = {
  title: 'تواصل معنا',
  description: 'تواصل مع أكاديمية إنجليزي.كوم على واتساب أو عبر النموذج: أسئلة عن الدورات، الأسعار والتسجيل.',
  alternates: { canonical: 'https://www.inglizi.com/contact' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
