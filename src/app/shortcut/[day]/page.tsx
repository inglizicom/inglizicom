import { notFound } from 'next/navigation'
import { TOTAL } from '@/data/shortcut/days'
import { DayRunner } from '../_app/DayRunner'

export default function ShortcutDay({ params }: { params: { day: string } }) {
  const n = Number(params.day)
  if (!Number.isInteger(n) || n < 1 || n > TOTAL) notFound()
  return <DayRunner n={n} />
}
