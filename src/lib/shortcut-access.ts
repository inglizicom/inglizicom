import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Access to English Shortcut (150 MAD). No database: the academy gives a buyer a CODE made from the phone number the
 * buyer gave us (an HMAC of that number under a server secret), and the buyer opens the app with both. Anyone with
 * the secret (the academy's script or the staff page) can make a code for any number, and nobody without it can.
 * A valid unlock sets a signed cookie, which the /shortcut layout checks on the server, so the lesson never reaches
 * a browser that has not unlocked it.
 */

export const COOKIE = 'shortcut_session'
const DAYS = 75
const secret = () => process.env.SHORTCUT_SECRET || process.env.VIIZA_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || ''
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789' // no 0/O, 1/I/L

/** The last nine digits identify a number whatever way it was typed (+212 6.., 00212 6.., 06..). */
export const normalizePhone = (raw: string) => String(raw ?? '').replace(/\D/g, '').slice(-9)
export const phoneOk = (p: string) => p.length === 9

const mac = (body: string) => createHmac('sha256', secret()).update(body).digest()

/** The code for a number: eight characters shown as XXXX-XXXX. */
export function codeFor(phone: string): string {
  const d = mac('shortcut-code:' + normalizePhone(phone))
  let out = ''
  for (let i = 0; i < 8; i++) out += ALPHABET[d[i] % ALPHABET.length]
  return out.slice(0, 4) + '-' + out.slice(4)
}

const squash = (c: string) => String(c ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')

export function codeMatches(phone: string, code: string): boolean {
  if (!secret() || !phoneOk(normalizePhone(phone))) return false
  const a = Buffer.from(squash(codeFor(phone))), b = Buffer.from(squash(code))
  return a.length === b.length && timingSafeEqual(a, b)
}

const sign = (body: string) => createHmac('sha256', secret()).update('session:' + body).digest('base64url')

export function makeSession(phone: string): { value: string; maxAge: number } {
  const exp = Math.floor(Date.now() / 1000) + DAYS * 86400
  const body = `${normalizePhone(phone)}.${exp}`
  return { value: `${body}.${sign(body)}`, maxAge: DAYS * 86400 }
}

/** The phone number's last nine digits when the cookie is genuine and not expired. */
export function readSession(value: string | undefined): string | null {
  if (!value || !secret()) return null
  const [phone, exp, sig] = value.split('.')
  if (!phone || !exp || !sig) return null
  const want = sign(`${phone}.${exp}`)
  if (want.length !== sig.length || !timingSafeEqual(Buffer.from(want), Buffer.from(sig))) return null
  if (Number(exp) < Date.now() / 1000) return null
  return phone
}
