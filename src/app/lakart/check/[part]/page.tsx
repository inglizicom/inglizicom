import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { LAKART_PARTS, LAKART_UNITS, unitContent } from '@/data/lakart-app'
import { COOKIE, currentAccess } from '@/lib/viiza-access'
import { PartCheck, type CheckPool } from '../../../viiza/_app/Check'

/**
 * /lakart/check/[part]: the review check after every five lessons, for
 * students with LA KAART access: ten questions made fresh from those
 * lessons' exchanges, words and sentences.
 */

export const dynamic = 'force-dynamic'

export default async function LakartCheck({ params }: { params: { part: string } }) {
  const r = Number(params.part)
  const range = LAKART_PARTS[r - 1]
  if (!range) notFound()
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'lakart')
  if (!access) redirect(`/lakart?locked=${range[0]}#signin`)

  const units = LAKART_UNITS.filter(u => u.n >= range[0] && u.n <= range[1])
  const content = units.map(u => ({ n: u.n, ...unitContent(u.n) }))
  const clips = Object.assign({}, ...content.map(c => c.clips)) as Record<string, string>
  // A question and its answer: the lesson's own, or a conversation's question with the line that follows it.
  const replies = content.flatMap(c => [
    ...c.exchanges.map(e => ({ cue: e.q, cueAr: e.qAr, reply: e.a, replyAr: e.aAr, stop: c.n })),
    ...c.talks.flatMap(t => t.lines.flatMap((l, i) => (l.text.endsWith('?') && t.lines[i + 1] ? [{ cue: l.text, cueAr: '', reply: t.lines[i + 1].text, replyAr: '', stop: c.n }] : []))),
  ])
  const words = content.flatMap(c => c.words.filter(w => /[؀-ۿ]/.test(w.ar)).map(w => ({ en: w.en, ar: w.ar, stop: c.n })))
  const lines = content.flatMap(c => c.talks.flatMap(t => t.lines.map(l => ({ en: l.text, ar: '', stop: c.n }))))
  const pool: CheckPool = { replies, words, lines }
  return (
    <PartCheck
      book={{ product: 'lakart', base: '/lakart', part: 'Review', unit: 'Lesson', reviewHash: 'talk' }}
      part={{ n: r, titleEn: `Lessons ${range[0]}–${range[1]}`, titleAr: 'مراجعة', icon: 'RotateCcw' }}
      stops={units.map(u => ({ n: u.n, titleEn: u.titleEn }))}
      pool={pool}
      clips={clips}
    />
  )
}
