import { dayPlan } from '@/data/challenge/days'
import { Home } from './_app/Home'

/**
 * /challenge: English Shortcut, the 30-day speaking challenge built on LA KAART.
 * `?locked=n` is where a day page sends someone without the book.
 */

export default function ChallengePage({ searchParams }: { searchParams: { locked?: string } }) {
  const locked = Number(searchParams.locked)
  return <Home locked={dayPlan(locked) ? locked : null} />
}
