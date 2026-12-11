'use client'
/* The free day's funnel, seen from the guest's device (migration 076). A guest has no account, so the device makes
   itself a random visitor id (`shortcut.visitor`) and reports how far it got in day 1 (`/api/shortcut/trial`); the
   page that sent them (`?src=` on /challenge or /shortcut/1) is kept with it. When the guest leaves a name and a
   WhatsApp number at the end (`/api/shortcut/lead`) the CRM gets a lead row, and when they later unlock with a token
   the unlock route links the visitor to their buyer row, so the CRM can count free day → number → paid. Nothing here
   is needed for the app to work: every call fails quietly. */

const VISITOR = 'shortcut.visitor'
const SRC = 'shortcut.src'

const get = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const set = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch {} }

const uuid = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  // older browsers: a v4 uuid from Math.random is good enough for counting visitors
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, ch => {
    const r = (Math.random() * 16) | 0
    return (ch === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

/** This device's visitor id, made on first use. */
export function visitorId(): string {
  let v = get(VISITOR)
  if (!v || !/^[0-9a-f-]{36}$/i.test(v)) { v = uuid(); set(VISITOR, v) }
  return v
}

/** The visitor id only if this device already has one (the unlock screen links it, but doesn't make one). */
export const knownVisitor = () => get(VISITOR)

/** Keeps the first `?src=` this device arrived with (an ad, a post, a QR code). */
export function rememberSrc() {
  try {
    const q = new URLSearchParams(window.location.search).get('src')
    if (q && !get(SRC)) set(SRC, q.slice(0, 40))
  } catch {}
}

let timer: ReturnType<typeof setTimeout> | undefined
let last = ''

/** Reports the guest's progress in the free day; repeated calls within a second are sent once. */
export function reportTrial(phases: number, done: boolean) {
  const key = `${phases}:${done}`
  if (key === last) return
  clearTimeout(timer)
  timer = setTimeout(() => {
    last = key
    fetch('/api/shortcut/trial', {
      method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ visitor: visitorId(), phases, done, src: get(SRC) || undefined }),
    }).catch(() => {})
  }, 800)
}

/** Sends the guest's name and number; resolves true when the academy has them. */
export async function sendLead(name: string, phone: string, city: string): Promise<boolean> {
  try {
    const r = await fetch('/api/shortcut/lead', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ visitor: visitorId(), name, phone, city }),
    })
    return r.ok
  } catch { return false }
}
