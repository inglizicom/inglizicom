import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { MOSSAFIR_PARTS, partPool } from '@/data/mossafir-app'
import { UNITS } from '@/data/viiza-speaking'
import { COOKIE, currentAccess } from '@/lib/viiza-access'
import { PartCheck } from '../../../viiza/_app/Check'

/**
 * /mossafir/check/[part]: the review check after each part, for students with
 * MOSSAFIR access: ten questions made fresh from its four units'
 * conversations and words.
 */

export const dynamic = 'force-dynamic'

export default async function MossafirCheck({ params }: { params: { part: string } }) {
  const part = MOSSAFIR_PARTS.find(p => String(p.n) === params.part)
  if (!part) notFound()
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'mossafir')
  if (!access) redirect(`/mossafir?locked=${part.units[0]}#signin`)

  const units = UNITS.filter(u => part.units.includes(u.n))
  return (
    <PartCheck
      book={{ product: 'mossafir', base: '/mossafir', part: 'Review', unit: 'Unit', reviewHash: 'talk' }}
      part={{ n: part.n, titleEn: part.title, titleAr: part.titleAr, icon: 'RotateCcw' }}
      stops={units.map(u => ({ n: u.n, titleEn: u.title }))}
      pool={partPool(units)}
      clips={{}}
    />
  )
}
