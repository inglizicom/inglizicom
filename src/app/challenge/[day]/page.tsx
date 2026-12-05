import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { dayContent } from '@/data/challenge/content'
import { dayPlan } from '@/data/challenge/days'
import { COOKIE, FREE, currentAccess } from '@/lib/viiza-access'
import { DayApp } from '../_app/Day'

/**
 * /challenge/[day]: one day of the challenge. The days are made of LA KAART's
 * lessons, so they open like /lakart/[n] does: for a signed-in student with the
 * book, or for anyone when the day uses only the free sample lesson (day 1).
 */

export const dynamic = 'force-dynamic'

export default async function ChallengeDayPage({ params }: { params: { day: string } }) {
  const plan = /^\d+$/.test(params.day) ? dayPlan(Number(params.day)) : undefined
  if (!plan) notFound()
  const free = plan.lessons.every(n => FREE.lakart.includes(n))
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'lakart')
  if (!free && !access) redirect(`/challenge?locked=${plan.day}`)
  return <DayApp key={plan.day} day={plan.day} content={dayContent(plan)} student={access?.name ?? null} />
}
