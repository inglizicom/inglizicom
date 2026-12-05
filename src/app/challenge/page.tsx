import { unitContent } from '@/data/lakart-app'
import { DayApp } from './_app/Day'

/**
 * /challenge: the Day 1 demo. It is built on LA KAART Lesson 1, which is the
 * free sample, so no sign-in is needed; later days must check book access the
 * way /lakart/[n] does.
 */

export default function ChallengePage() {
  const c = unitContent(1)
  return <DayApp words={c.words} talk={c.talks[0]} clips={c.clips} />
}
