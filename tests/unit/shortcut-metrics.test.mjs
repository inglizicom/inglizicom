// Unit tests for src/lib/shortcut-metrics.ts — English Shortcut's CRM numbers.
//
//   npm run test:unit

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { isStuck, reminderMessage, reminderStage, salesByDay, shortcutStats, trialStats } from '../../src/lib/shortcut-metrics.ts'

const NOW = Date.parse('2026-12-10T12:00:00Z')
const ago = d => new Date(NOW - d * 864e5).toISOString()
const b = (o = {}) => ({ status: 'paid', source: 'instagram', price_mad: 150, paid_at: ago(0), created_at: ago(5), days_done: 0, first_seen_at: null, last_seen_at: null, ...o })

describe('shortcut metrics', () => {
  const rows = [
    b({ days_done: 4, first_seen_at: ago(5), last_seen_at: ago(0) }),
    b({ source: 'tiktok', days_done: 1, first_seen_at: ago(5), last_seen_at: ago(4) }),
    b({ source: 'tiktok', paid_at: ago(2) }),
    b({ status: 'lead', source: 'tiktok', paid_at: null }),
    b({ status: 'refunded', price_mad: 150, paid_at: ago(3) }),
    b({ status: 'free', price_mad: 0, paid_at: null, days_done: 30, first_seen_at: ago(40), last_seen_at: ago(10) }),
  ]
  const s = shortcutStats(rows, NOW)

  it('counts revenue from paid buyers only, and conversion without gifts', () => {
    assert.equal(s.paid, 3)
    assert.equal(s.revenue, 450)
    assert.equal(s.conversion, 60) // 3 paid of 5 who asked (the free one is left out)
  })

  it('follows behaviour of buyers with access', () => {
    assert.equal(s.withAccess, 4)
    assert.equal(s.started, 3)
    assert.equal(s.startRate, 75)
    assert.equal(s.active7, 2)
    assert.equal(s.stuck, 1) // seen 4 days ago, not finished; the finished one is never stuck
    assert.equal(s.finished, 1)
    assert.equal(s.avgDays, 11.7)
    assert.deepEqual(s.reached.slice(0, 5), [3, 2, 2, 2, 1])
    assert.equal(s.reached[29], 1)
  })

  it('groups by source, best revenue first', () => {
    assert.deepEqual(s.sources[0], { source: 'tiktok', leads: 3, paid: 2, revenue: 300 })
    assert.deepEqual(s.sources.find(x => x.source === 'instagram'), { source: 'instagram', leads: 2, paid: 1, revenue: 150 })
  })

  it('a buyer who never opened the app is not stuck', () => {
    assert.equal(isStuck(b(), NOW), false)
  })

  it('puts sales on their Morocco day', () => {
    const days = salesByDay(rows, 7, NOW)
    assert.equal(days.length, 7)
    assert.equal(days[6].date, '2026-12-10')
    assert.equal(days[6].sales, 2)
    assert.equal(days[4].revenue, 150)
    assert.equal(days.reduce((n, d) => n + d.sales, 0), 3)
  })
})

describe('shortcut free day funnel (076)', () => {
  const t = (o = {}) => ({ phases: 0, done: false, src: null, buyer_id: null, lead_at: null, first_at: ago(1), ...o })
  const buyers = [{ ...b({ status: 'paid' }), id: 'p1' }, { ...b({ status: 'lead', source: 'free_day' }), id: 'l1' }]
  const trials = [
    t({ phases: 9, done: true, src: 'ig', lead_at: ago(1), buyer_id: 'l1' }),
    t({ phases: 9, done: true, src: 'ig', buyer_id: 'p1' }),
    t({ phases: 3, src: 'ig' }),
    t({ phases: 1 }),
    t({ phases: 9, done: true, first_at: ago(45) }), // outside the 30 days
  ]
  const s = trialStats(trials, buyers, 30, NOW)

  it('counts visitors, finishers, leads and payers over the window', () => {
    assert.equal(s.visitors, 4)
    assert.equal(s.finished, 2)
    assert.equal(s.leads, 1)
    assert.equal(s.paid, 1) // only the trial linked to a paid buyer
    assert.equal(s.finishRate, 50)
    assert.equal(s.leadRate, 50)
  })

  it('follows the ten steps and groups by source', () => {
    assert.deepEqual(s.reachedStep, [4, 3, 3, 2, 2, 2, 2, 2, 2, 0])
    assert.deepEqual(s.sources.map(x => [x.src, x.visitors]), [['ig', 3], ['direct', 1]])
  })
})

describe('shortcut reminders', () => {
  const r = (o = {}) => ({ full_name: 'Sara Amrani', current_day: 1, ...b(o) })

  it('picks the stage that matches where the buyer is', () => {
    assert.equal(reminderStage(r({ paid_at: ago(3) }), NOW), 'never')
    assert.equal(reminderStage(r({ paid_at: ago(1) }), NOW), null) // give them two days
    assert.equal(reminderStage(r({ days_done: 5, first_seen_at: ago(9), last_seen_at: ago(4) }), NOW), 'stuck')
    assert.equal(reminderStage(r({ days_done: 5, first_seen_at: ago(9), last_seen_at: ago(1) }), NOW), null)
    assert.equal(reminderStage(r({ days_done: 30, first_seen_at: ago(40), last_seen_at: ago(1) }), NOW), 'finished')
    assert.equal(reminderStage(r({ status: 'lead', source: 'free_day', paid_at: null }), NOW), 'free_day')
    assert.equal(reminderStage(r({ status: 'lead', paid_at: null }), NOW), null)
    assert.equal(reminderStage(r({ status: 'refunded' }), NOW), null)
  })

  it('writes to the buyer by first name, with their day and the price', () => {
    const stuck = reminderMessage(r({ days_done: 5, current_day: 6 }), 'stuck')
    assert.match(stuck, /مرحبًا Sara/)
    assert.match(stuck, /اليوم 6 من 30/)
    assert.match(stuck, /\/shortcut\/6/)
    assert.match(reminderMessage(r(), 'free_day', 200), /200 درهم/)
  })
})
