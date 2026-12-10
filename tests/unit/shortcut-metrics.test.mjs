// Unit tests for src/lib/shortcut-metrics.ts — English Shortcut's CRM numbers.
//
//   npm run test:unit

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { isStuck, salesByDay, shortcutStats } from '../../src/lib/shortcut-metrics.ts'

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
