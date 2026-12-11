import { NextResponse, type NextRequest } from 'next/server'
import QRCode from 'qrcode'
import { COOKIE, readSession } from '@/lib/shortcut-access'
import { rateLimiter } from '@/lib/rate-limit'
import { parseSheet, sheetFileName, sheetHtml, SITE } from '@/lib/shortcut-sheet'
import { openBrowser } from '@/lib/weekly-report-server'

/**
 * GET /api/shortcut/sheet?day=<1-30|all>&name=&city=: English Shortcut's day sheet as a PDF (the day's words,
 * expressions, conversation and the student's speech with their name and city, one or two A4 pages in the books'
 * look: lib/shortcut-sheet.ts); day=all is the whole notebook. Day 1 is free like the day itself; the rest need the buyer's session cookie. The content is the same
 * for everyone, so finished files are kept in memory per day and name while the instance lives.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const allow = rateLimiter(20, 10 * 60_000)
const cache = new Map<string, Buffer>()

const qrSvg = (url: string) => QRCode.toString(url, { type: 'svg', margin: 0, color: { dark: '#0F1240', light: '#FFFFFF' } })

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const which = parseSheet(url.searchParams.get('day'))
  if (which === null) return NextResponse.json({ error: 'bad_day' }, { status: 400 })
  if (which !== 1 && !readSession(req.cookies.get(COOKIE)?.value)) return NextResponse.json({ error: 'locked' }, { status: 401 })

  const clean = (k: string) => (url.searchParams.get(k) ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40)
  const owner = clean('name'), city = clean('city')
  const key = `${which}|${owner}|${city}`
  let pdf = cache.get(key)
  if (!pdf) {
    if (!allow(req)) return NextResponse.json({ error: 'slow down' }, { status: 429 })
    // Drawings are fetched by the browser: from the live site in production, from this server elsewhere.
    const origin = process.env.VERCEL_ENV === 'production' ? SITE : url.origin
    const codes = new Map<string, string>()
    for (const d of [...(which === 'all' ? Array.from({ length: 30 }, (_, i) => i + 1) : [which]), 'home' as const]) {
      codes.set(String(d), await qrSvg(d === 'home' ? `${SITE}/shortcut` : `${SITE}/shortcut/${d}`))
    }
    const html = sheetHtml(which, { origin, owner, city, qr: d => codes.get(String(d)) ?? '' })
    const browser = await openBrowser()
    try {
      const page = await browser.newPage()
      // Open the site first: the page then shares the drawings' origin, and its script may redraw them as JPEGs.
      await page.goto(`${origin}/robots.txt`, { waitUntil: 'load', timeout: 20_000 })
      await page.setContent(html, { waitUntil: 'load', timeout: 45_000 })
      await page.waitForFunction('window.__fit === true', { timeout: 15_000 })
      pdf = Buffer.from(await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }))
    } catch (e) {
      console.error('shortcut sheet', e)
      return NextResponse.json({ error: 'render_failed' }, { status: 500 })
    } finally { await browser.close() }
    if (cache.size > 60) cache.clear()
    cache.set(key, pdf)
  }
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': `attachment; filename="${sheetFileName(which)}"`,
      'cache-control': 'private, max-age=3600',
    },
  })
}
