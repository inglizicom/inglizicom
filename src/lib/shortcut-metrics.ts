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

/* ── The free day's funnel (migration 076) ─────────────────────────────────────────────────────────────────────
 * One row per guest device that opened day 1 without a token (`shortcut_trial`). `phases` is how many of the ten
 * steps it finished; `lead_at` is set when the guest left a number; `buyer_id` links it to a buyer row (a lead from
 * the form, or a token unlocked on the same device). "paid" counts linked buyers whose status is paid.
 */

export interface MetricTrial { phases: number; done: boolean; src: string | null; buyer_id: string | null; lead_at: string | null; first_at: string }

export function trialStats(trials: MetricTrial[], buyers: (MetricBuyer & { id: string })[], sinceDays = 30, now = Date.now()) {
  const rows = trials.filter(t => now - new Date(t.first_at).getTime() < sinceDays * DAY)
  const paidIds = new Set(buyers.filter(b => b.status === 'paid').map(b => b.id))
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
  const count = (list: MetricTrial[]) => ({
    visitors: list.length,
    finished: list.filter(t => t.done).length,
    leads: list.filter(t => t.lead_at).length,
    paid: list.filter(t => t.buyer_id && paidIds.has(t.buyer_id)).length,
  })
  const all = count(rows)
  // reachedStep[i]: devices that finished at least i + 1 of the ten steps (nine before 2026-12-11)
  const reachedStep = Array.from({ length: 10 }, (_, i) => rows.filter(t => t.phases >= i + 1).length)
  const bySrc = new Map<string, MetricTrial[]>()
  for (const t of rows) { const k = t.src || 'direct'; bySrc.set(k, [...(bySrc.get(k) ?? []), t]) }
  return {
    ...all,
    finishRate: pct(all.finished, all.visitors),
    leadRate: pct(all.leads, all.finished),
    payRate: pct(all.paid, all.visitors),
    reachedStep,
    sources: [...bySrc.entries()].map(([src, list]) => ({ src, ...count(list) })).sort((a, b) => b.visitors - a.visitors),
  }
}

/* ── Who to write to today, and what to say ───────────────────────────────────────────────────────────────────
 *   never      has access, got their token 2+ days ago and never opened the app
 *   stuck      has access, started, not finished, not seen for 3+ days (isStuck)
 *   finished   did all 30 days: congratulations, the certificate, ask for a testimonial
 *   free_day   a lead from the free day's form who has not paid: offer days 2–30
 * The message is WhatsApp text in Arabic; staff send it with one click (waLink).
 */

export type ReminderStage = 'never' | 'stuck' | 'finished' | 'free_day'
export interface ReminderBuyer extends MetricBuyer { full_name: string; current_day: number }

export function reminderStage(b: ReminderBuyer, now = Date.now()): ReminderStage | null {
  if (b.status === 'lead') return b.source === 'free_day' ? 'free_day' : null
  if (!hasAccess(b)) return null
  if (b.days_done >= 30) return 'finished'
  if (!b.first_seen_at) return now - new Date(b.paid_at ?? b.created_at).getTime() >= 2 * DAY ? 'never' : null
  return isStuck(b, now) ? 'stuck' : null
}

export const REMINDER_AR: Record<ReminderStage, string> = { never: 'لم يفتح التطبيق', stuck: 'توقّف', finished: 'أنهى التحدي', free_day: 'جرّب اليوم المجاني' }

export function reminderMessage(b: ReminderBuyer, stage: ReminderStage, price = 200, origin = 'https://www.inglizi.com') {
  const first = b.full_name.trim().split(/\s+/)[0] || ''
  const day = Math.min(30, Math.max(1, b.current_day || b.days_done + 1))
  switch (stage) {
    case 'never':
      return `مرحبًا ${first} 👋\nلاحظنا أنك لم تبدأ تحدّي English Shortcut بعد. اليوم الأول يأخذ 20 دقيقة فقط.\n\nافتح من هنا:\n${origin}/shortcut\n\nإذا ضاع منك التوكن أو عندك مشكلة في الدخول، أجبني هنا وأساعدك.`
    case 'stuck':
      return `مرحبًا ${first} 👋\nأنت في اليوم ${day} من ${30} في English Shortcut، وباقي لك ${30 - b.days_done} يومًا فقط حتى تتكلّم دقيقة كاملة بالإنجليزية.\n\nعشرون دقيقة اليوم تكفي:\n${origin}/shortcut/${day}\n\nإذا كان شيء صعبًا، قل لي وأساعدك. 💪`
    case 'finished':
      return `مبروك ${first}! 🎉\nأنهيت الثلاثين يومًا من English Shortcut. شهادتك في لوحتك في التطبيق، حمّلها وشاركها.\n\nهل تكتب لنا جملة أو تسجّل فيديو قصيرًا عن تجربتك؟ يساعدنا كثيرًا. شكرًا لك!`
    case 'free_day':
      return `مرحبًا ${first} 👋\nشكرًا لأنك جرّبت اليوم الأول من English Shortcut.\n\nالتحدي كاملًا: 30 يومًا، 150 جملة و30 حوارًا، وفي آخره تتكلّم دقيقة كاملة عن نفسك بالإنجليزية. الثمن ${price} درهم مرة واحدة، وتكمل من اليوم 2 وتقدّمك محفوظ.\n\nهل نرسل لك التوكن؟`
  }
}
