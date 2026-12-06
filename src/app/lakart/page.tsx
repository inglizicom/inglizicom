import { cookies } from 'next/headers'
import { LAKART_PARTS, LAKART_UNITS } from '@/data/lakart-app'
import { COOKIE, FREE, currentAccess } from '@/lib/viiza-access'
import { unitCovers } from '@/data/kaart-packs'
import { LakartHome } from './_app/Home'

/**
 * /lakart: the Starter, the 25 lessons, the review checks and the sticker
 * album. The server checks the sign-in and sends only the units' titles; a
 * unit's content is sent by /lakart/[n] once the student may open it.
 */

export const dynamic = 'force-dynamic'

export default async function LakartHomePage({ searchParams }: { searchParams: { locked?: string } }) {
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'lakart')
  return (
    <LakartHome
      units={LAKART_UNITS.map(u => ({ ...u, pic: unitCovers()[u.n] }))}
      parts={LAKART_PARTS}
      access={access ? { name: access.name, until: access.until } : null}
      free={FREE.lakart}
      locked={Number(searchParams.locked) || undefined}
    />
  )
}
