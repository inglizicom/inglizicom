/**
 * The numbers of English Shortcut's CRM page (migration 075), kept apart from the page so they are tested
 * (tests/unit/shortcut-metrics.test.mjs). Pure functions of the buyer rows and the time.
 *
 *   revenue     sum of price_mad over status 'paid' (free, lead and refunded count nothing)
 *   conversion  paid ÷ (paid + lead + refunded): of the people who asked, how many bought; free is left out
 *   started     buyers with access who opened the app at least once (first_seen_at)
 *   active 7 d  buyers with access seen in the last seven days
 *   stuck       buyers with access who started, have not finished, and were not seen for three days or more
 *   reached[n]  buyers with access who finished at least n days: the retention curve, day 1 … 30
 */

export interface MetricBuyer {
  status: 'lead' | 'paid' | 'free' | 'refunded'
  source: string
  price_mad: number
  paid_at: string | null
  created_at: string
  days_done: number
  first_seen_at: string | null
  last_seen_at: string | null
}

const DAY = 864e5
export const hasAccess = (b: MetricBuyer) => b.status === 'paid' || b.status === 'free'

/** Days since the buyer was last seen, or null when they never opened the app. */
export const idleDays = (b: MetricBuyer, now = Date.now()) => (b.last_seen_at ? Math.floor((now - new Date(b.last_seen_at).getTime()) / DAY) : null)

export const isStuck = (b: MetricBuyer, now = Date.now()) => hasAccess(b) && !!b.first_seen_at && b.days_done < 30 && (idleDays(b, now) ?? 0) >= 3

export function shortcutStats(rows: MetricBuyer[], now = Date.now()) {
  const paid = rows.filter(b => b.status === 'paid')
  const access = rows.filter(hasAccess)
  const asked = rows.filter(b => b.status !== 'free')
  const started = access.filter(b => b.first_seen_at)
  const reached = Array.from({ length: 30 }, (_, i) => access.filter(b => b.days_done >= i + 1).length)
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)

  const bySource = new Map<string, { source: string; leads: number; paid: number; revenue: number }>()
  for (const b of rows) {
    const s = bySource.get(b.source) ?? { source: b.source, leads: 0, paid: 0, revenue: 0 }
    if (b.status !== 'free') s.leads++
    if (b.status === 'paid') { s.paid++; s.revenue += b.price_mad }
    bySource.set(b.source, s)
  }

  return {
    buyers: rows.length,
    paid: paid.length,
    leads: rows.filter(b => b.status === 'lead').length,
    free: rows.filter(b => b.status === 'free').length,
    refunded: rows.filter(b => b.status === 'refunded').length,
    revenue: paid.reduce((n, b) => n + b.price_mad, 0),
    conversion: pct(paid.length, asked.length),
    withAccess: access.length,
    started: started.length,
    startRate: pct(started.length, access.length),
    active7: access.filter(b => b.last_seen_at && now - new Date(b.last_seen_at).getTime() < 7 * DAY).length,
    stuck: access.filter(b => isStuck(b, now)).length,
    finished: access.filter(b => b.days_done >= 30).length,
    avgDays: started.length ? Math.round((started.reduce((n, b) => n + b.days_done, 0) / started.length) * 10) / 10 : 0,
    reached,
    sources: [...bySource.values()].sort((a, b) => b.revenue - a.revenue || b.leads - a.leads),
  }
}

/** Sales per day over the last `days` days, on the Morocco clock (by paid_at). */
export function salesByDay(rows: MetricBuyer[], days = 14, now = Date.now()) {
  const key = (t: number) => new Date(t).toLocaleDateString('en-CA', { timeZone: 'Africa/Casablanca' })
  const out = Array.from({ length: days }, (_, i) => ({ date: key(now - (days - 1 - i) * DAY), sales: 0, revenue: 0 }))
  const at = new Map(out.map((d, i) => [d.date, i]))
  for (const b of rows) {
    if (b.status !== 'paid' || !b.paid_at) continue
    const i = at.get(key(new Date(b.paid_at).getTime()))
    if (i !== undefined) { out[i].sales++; out[i].revenue += b.price_mad }
  }
  return out
}
