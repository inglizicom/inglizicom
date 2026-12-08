import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { LAKART_UNITS, lakartBook, unitBySlug, unitContent, unitPages } from '@/data/lakart-app'
import { walk } from '@/data/level1-book-pages'
import { COOKIE, FREE, currentAccess } from '@/lib/viiza-access'
import { kaartExtraClipMap, kaartUnitVocab } from '@/data/lakart-vocab-app'
import { toJson } from '../../piirmi/_app/serial'
import { UnitApp } from '../_app/Unit'

/**
 * /lakart/[n]: one unit of LA KAART interactive (a lesson 1–25, or s1–s8 of
 * the Starter). Only a signed-in student with LA KAART access (or anyone,
 * for the free sample lesson) gets the unit's content and its printed
 * pages; everyone else goes back to sign in.
 */

export const dynamic = 'force-dynamic'

export default async function LakartUnitPage({ params }: { params: { n: string } }) {
  const u = unitBySlug(params.n)
  if (!u) notFound()
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'lakart')
  if (!access && !FREE.lakart.includes(u.n)) redirect(`/lakart?locked=${u.n}#signin`)

  const pages = unitPages(u.n)
  // The book numbers its conversations and exercises across all its pages; the
  // numbers travel in reading order, as the blocks lose their identity on the way.
  const { talkNo, exNo } = lakartBook()
  const blocks = pages.flatMap(p => [...walk(p.lesson.blocks)])
  const at = LAKART_UNITS.indexOf(u)
  return (
    <UnitApp
      unit={u}
      content={unitContent(u.n)}
      vocab={kaartUnitVocab(u.n)}
      extraClips={kaartExtraClipMap(u.n)}
      prev={LAKART_UNITS[at - 1] ?? null}
      next={LAKART_UNITS[at + 1] ?? null}
      sample={!access}
      pagesJson={toJson(pages)}
      talkNos={blocks.filter(b => b.t === 'talk').map(b => talkNo.get(b) ?? 0)}
      exNos={blocks.filter(b => b.t === 'exercise').map(b => exNo.get(b) ?? 0)}
    />
  )
}
