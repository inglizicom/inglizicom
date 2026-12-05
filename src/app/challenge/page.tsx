import type { Metadata } from 'next'
import { dayPlan } from '@/data/challenge/days'
import { Landing } from './_app/Landing'

/**
 * /challenge: English Shortcut, the 30-day speaking challenge built on LA KAART.
 * `?locked=n` is where a day page sends someone without the book. This front
 * page is public and searchable; the day pages stay out of search (layout).
 */

export const metadata: Metadata = {
  title: 'English Shortcut · تحدي 30 يومًا لتبدأ تتكلّم الإنجليزية',
  description: 'جلسة قصيرة كل يوم: استمع، ردّد، وتحدَّ نفسك بالفيديو. اليوم الأول مجاني.',
  alternates: { canonical: 'https://www.inglizi.com/challenge' },
  robots: { index: true, follow: true },
}

export default function ChallengePage({ searchParams }: { searchParams: { locked?: string } }) {
  const locked = Number(searchParams.locked)
  return <Landing locked={dayPlan(locked) ? locked : null} />
}
