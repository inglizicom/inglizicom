import { cookies } from 'next/headers'
import { EVERYDAY_UNITS, REVIEWS, photoOf } from '@/data/everyday-book'
import { COOKIE, FREE, currentAccess } from '@/lib/viiza-access'
import { PiirmiHome } from './_app/Home'

/**
 * /piirmi: the book's 19 units, its four reviews and the sticker album. The
 * server checks the sign-in and sends only the units' titles; a unit's
 * content is sent by /piirmi/[n] once the student may open it.
 */

export const dynamic = 'force-dynamic'

/** The word whose drawing fronts a unit, where its first word does not say what the unit is. */
const COVER: Record<number, string> = { 3: 'check the fridge', 11: 'haircut', 13: 'doctor', 15: 'taxi', 16: 'traffic lights', 17: 'key card', 18: 'ATM' }

export default async function PiirmiHomePage({ searchParams }: { searchParams: { locked?: string } }) {
  const access = await currentAccess(cookies().get(COOKIE)?.value, 'piirmi')
  return (
    <PiirmiHome
      units={EVERYDAY_UNITS.map(({ n, titleEn, titleAr, icons, vocab }) => ({ n, titleEn, titleAr, icon: icons[0], pic: [COVER[n], ...vocab.map(([, en]) => en)].filter(Boolean).map(en => photoOf(n, en)).find(p => p.startsWith('/books/')) }))}
      reviews={REVIEWS}
      access={access ? { name: access.name, until: access.until } : null}
      free={FREE.piirmi}
      locked={Number(searchParams.locked) || undefined}
    />
  )
}
