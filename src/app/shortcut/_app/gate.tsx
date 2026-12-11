import { cookies } from 'next/headers'
import { COOKIE, readSession } from '@/lib/shortcut-access'

/** Server side only: whether this visitor has opened English Shortcut with their phone and token (or code). */
export const hasAccess = () => !!readSession(cookies().get(COOKIE)?.value)

/** The free day: anyone can do it, with no token and nothing to fill in. */
export const FREE_DAY = 1
