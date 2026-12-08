import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { KPLUS } from '../../src/data/lakart-vocab-plus.ts'
import { LAKART_UNITS, unitContent } from '../../src/data/lakart-app.ts'
import { buildWordbookPages } from '../../src/data/level1-wordbook.ts'

const norm = s => s.toLowerCase().replace(/[.?!,’']/g, '').replace(/^(a|an|the|to|some|my|your) /, '').replace(/\s+/g, ' ').trim()

describe('LA KAART vocabulary book: extra words', () => {
  test('every unit has its extras, in full', () => {
    for (const u of LAKART_UNITS) {
      const k = KPLUS[u.n]
      assert.ok(k, `${u.label} has extras`)
      assert.equal(k.g1.length, 6, `${u.label} g1`)
      assert.equal(k.g2.length, 8, `${u.label} g2`)
      assert.equal(k.g3.length, 8, `${u.label} g3`)
      assert.equal(k.more.length, 8, `${u.label} more`)
      assert.equal(k.talk.length, 6, `${u.label} talk`)
      assert.equal(k.qa.length, 6, `${u.label} qa`)
      assert.equal(k.partners.length, 6, `${u.label} partners`)
      assert.equal(k.mistakes.length, 3, `${u.label} mistakes`)
      for (const [en, ar] of [...k.g1, ...k.g2, ...k.g3, ...k.more]) assert.ok(en && ar, `${u.label}: ${en}`)
      for (const [en, , ex] of k.g1) assert.ok(ex, `${u.label}: ${en} has an example`)
    }
  })

  test('an extra word is never a word of the course book, and never repeats', () => {
    const course = new Set()
    for (const u of LAKART_UNITS) for (const w of unitContent(u.n).words) for (const p of w.en.split('—').pop().split('/')) course.add(norm(p))
    const seen = new Map()
    for (const [n, k] of Object.entries(KPLUS)) for (const g of ['g1', 'g2', 'g3', 'more']) for (const [en] of k[g]) {
      const key = norm(en)
      assert.ok(!course.has(key), `${en} (unit ${n}) is in the course book`)
      assert.ok(!seen.has(key), `${en} (unit ${n}) repeats unit ${seen.get(key)}`)
      seen.set(key, n)
    }
  })

  test('the vocabulary book prints two extra pages for every unit', () => {
    const { pages } = buildWordbookPages('t')
    for (const u of LAKART_UNITS) for (const p of ['kx', 'kq']) assert.ok(pages.some(x => x.key === `${p}-${u.n}`), `${p}-${u.n}`)
  })
})
