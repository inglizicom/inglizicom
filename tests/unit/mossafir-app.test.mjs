import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MOSSAFIR_PARTS, MOSSAFIR_UNITS, partPool, reviewOfUnit, unitBySlug } from '../../src/data/mossafir-app.ts'
import { UNITS } from '../../src/data/viiza-speaking/index.ts'
import { unitFirstPage } from '../../src/data/viiza-speaking/plan.ts'

test('the app has the book’s 24 units in six parts, each found by its number', () => {
  assert.equal(MOSSAFIR_UNITS.length, 24)
  assert.deepEqual(MOSSAFIR_PARTS.flatMap(p => p.units), MOSSAFIR_UNITS.map(u => u.n))
  assert.equal(unitBySlug('24').n, 24)
  assert.equal(unitBySlug('25'), undefined)
  assert.equal(unitBySlug('1.0'), undefined)
})

test('book view numbers a unit’s pages as the printed book does', () => {
  assert.deepEqual([1, 2, 5, 17, 24].map(unitFirstPage), [6, 16, 49, 178, 251])
})

test('each part’s review conversation sits with its last unit', () => {
  assert.deepEqual(MOSSAFIR_UNITS.filter(u => reviewOfUnit(u.n)).map(u => [u.n, reviewOfUnit(u.n).part]), [[4, 1], [8, 2], [12, 3], [16, 4], [20, 5], [24, 6]])
})

test('every part has enough material for a ten-question check', () => {
  for (const p of MOSSAFIR_PARTS) {
    const pool = partPool(UNITS.filter(u => p.units.includes(u.n)))
    assert.ok(pool.replies.length >= 4 && pool.words.length >= 3 && pool.lines.length >= 3, `part ${p.n}`)
    assert.ok(pool.lines.every(l => !/[{}]/.test(l.en)), `part ${p.n}: braces`)
  }
})
