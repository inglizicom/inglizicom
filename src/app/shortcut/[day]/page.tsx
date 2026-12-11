import { notFound } from 'next/navigation'
import { TOTAL } from '@/data/shortcut/days'
import { DayRunner } from '../_app/DayRunner'
import { LockScreen } from '../_app/Lock'
import { FREE_DAY, hasAccess } from '../_app/gate'

/** One day of the challenge. Day 1 is open to everyone (a guest does it on their own device, nothing is sent);
 *  every other day needs the lock screen's phone + token. */
export default function ShortcutDay({ params }: { params: { day: string } }) {
  const n = Number(params.day)
  if (!Number.isInteger(n) || n < 1 || n > TOTAL) notFound()
  const access = hasAccess()
  if (!access && n !== FREE_DAY) return <LockScreen />
  return <DayRunner n={n} guest={!access} />
}
