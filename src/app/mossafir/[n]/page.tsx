import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { MOSSAFIR_UNITS, reviewOfUnit, unitBySlug } from '@/data/mossafir-app'
import { unitFirstPage } from '@/data/viiza-speaking/plan'
import { COOKIE, FREE, currentAccess } from '@/lib/viiza-access'
import { UnitApp } from '../_app/Unit'

/**
 * /mossafir/[n]: one unit. Only a signed-in student with MOSSAFIR access (or
 * anyone, for the free sample unit) gets its content; everyone else goes back
 * to sign in.
 */

export const dynamic = 'force-dynamic'

export default async function MossafirUnitPage({ params }: { params: { n: string } }) {
  const u = unitBySlug(params.n)
  if (!u) notFound()
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'mossafir')
  if (!access && !FREE.mossafir.includes(u.n)) redirect(`/mossafir?locked=${u.n}#signin`)

  const at = MOSSAFIR_UNITS.findIndex(x => x.n === u.n)
  return (
    <UnitApp
      key={u.n}
      unit={u}
      review={reviewOfUnit(u.n)}
      prev={MOSSAFIR_UNITS[at - 1]?.n ?? null}
      next={MOSSAFIR_UNITS[at + 1]?.n ?? null}
      sample={!access}
      firstPage={unitFirstPage(u.n)}
    />
  )
}
