import { cookies } from 'next/headers'
import { MOSSAFIR_PARTS, MOSSAFIR_UNITS } from '@/data/mossafir-app'
import { COOKIE, FREE, currentAccess } from '@/lib/viiza-access'
import { MossafirHome } from './_app/Home'

/**
 * /mossafir: the six parts, their units and review checks. The server checks
 * the sign-in and sends only the units' titles; a unit's content is sent by
 * /mossafir/[n] once the student may open it.
 */

export const dynamic = 'force-dynamic'

export default async function MossafirHomePage({ searchParams }: { searchParams: { locked?: string } }) {
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'mossafir')
  return (
    <MossafirHome
      units={MOSSAFIR_UNITS}
      parts={MOSSAFIR_PARTS}
      access={access ? { name: access.name, until: access.until } : null}
      free={FREE.mossafir}
      locked={Number(searchParams.locked) || undefined}
    />
  )
}
