import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LAKART_PARTS, LAKART_UNITS, lakartBook, unitBySlug, unitContent, unitPages } from '../../src/data/lakart-app.ts'

test('the app has the Starter and the 25 lessons, each with a slug and its printed pages', () => {
  assert.equal(LAKART_UNITS.length, 33)
  assert.equal(new Set(LAKART_UNITS.map(u => u.slug)).size, 33)
  assert.equal(unitBySlug('s1').n, 101)
  assert.equal(unitBySlug('25').n, 25)
  assert.equal(unitBySlug('26'), undefined)
  for (const u of LAKART_UNITS) {
    assert.ok(u.titleEn && u.titleAr && u.icon, u.slug)
    assert.ok(unitPages(u.n).length >= 3, u.slug)
  }
  assert.deepEqual(LAKART_PARTS.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i)), Array.from({ length: 25 }, (_, i) => i + 1))
})

test('every exercise of the book is in exactly one unit, with its book number', () => {
  const inApp = LAKART_UNITS.flatMap(u => unitContent(u.n).practice.flatMap(p => p.exercises.map(e => e.no))).sort((a, b) => a - b)
  assert.deepEqual(inApp, [...lakartBook().exNo.values()])
})

test('every choice question has its answer among the choices', () => {
  for (const u of LAKART_UNITS) for (const p of unitContent(u.n).practice) for (const { no, block } of p.exercises) {
    for (const it of block.items) if (it.options) assert.ok(it.options.includes(it.a), `exercise ${no}: ${it.a}`)
  }
})

test('lessons 1–19 carry recorded audio for their conversations, later units none', () => {
  for (let n = 1; n <= 19; n++) {
    const c = unitContent(n)
    assert.ok(Object.keys(c.clips).length > 0, `lesson ${n}`)
    // Lesson 5 has no conversation of its own (its talks are the speaking pages, read by the browser).
    if (n !== 5) assert.ok(c.clips[c.talks[0]?.lines[0].text] || !c.talks.length, `lesson ${n}: ${c.talks[0]?.lines[0].text}`)
  }
  assert.deepEqual(unitContent(20).clips, {})
  assert.deepEqual(unitContent(101).clips, {})
})
