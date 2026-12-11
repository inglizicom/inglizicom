import type { Metadata } from 'next'
import { Landing, PRICE_MAD } from './_app/Landing'

/**
 * /challenge: the public, searchable front page of English Shortcut, the 30-day speaking challenge. The app itself
 * is /shortcut (day 1 free there, the rest with a token); the old LA KAART-based challenge days are gone and their
 * links land in the new app ([day]/page.tsx).
 */

export const metadata: Metadata = {
  title: 'English Shortcut · تحدي 30 يومًا لتبدأ تتكلّم الإنجليزية',
  description: `كل يوم كلمات وخمس جمل وحوار من حياتك: تسمع، تنطق، ثم تتكلّم. اليوم الأول مجاني، والتحدي كاملًا بـ ${PRICE_MAD} درهم.`,
  alternates: { canonical: 'https://www.inglizi.com/challenge' },
  robots: { index: true, follow: true },
}

export default function ChallengePage() {
  return <Landing />
}
