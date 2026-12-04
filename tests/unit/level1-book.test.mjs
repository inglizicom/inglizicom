import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LEVEL1_LESSONS } from '../../src/data/level1-book.ts'
import { LEVEL1_V2_LESSONS } from '../../src/data/level1-book-v2.ts'
import { LEVEL1_REVIEWS, LEVEL1_STARTER, STARTER_REVIEW } from '../../src/data/level1-book-extra.ts'
import { LEVEL1_TALKS } from '../../src/data/level1-book-talks.ts'
import { LEVEL1_TESTS } from '../../src/data/level1-book-tests.ts'

/** Every block, rows and talk asides included. */
function* blocks(list) {
  for (const b of list) {
    yield b
    if (b.t === 'row') for (const col of b.blocks) yield* blocks(col)
    if (b.t === 'talk' && b.aside) yield* blocks(b.aside)
  }
}

test('both editions follow the same 19-lesson path', () => {
  assert.equal(LEVEL1_LESSONS.length, 19)
  assert.equal(LEVEL1_V2_LESSONS.length, 19)
  assert.deepEqual(LEVEL1_V2_LESSONS.map(l => l.n), LEVEL1_LESSONS.map(l => l.n))
})

test('the second edition is new: no conversation line is copied from the first', () => {
  const old = new Set(LEVEL1_LESSONS.flatMap(l => [...blocks(l.blocks)]).filter(b => b.t === 'talk').flatMap(b => b.lines))
  for (const l of LEVEL1_V2_LESSONS) {
    for (const b of blocks(l.blocks)) if (b.t === 'talk') for (const line of b.lines) assert.ok(!old.has(line), `lesson ${l.n}: ${line}`)
  }
})

test('every conversation line names its speaker, and nothing is empty', () => {
  for (const l of LEVEL1_V2_LESSONS) {
    const talks = [...blocks(l.blocks)].filter(b => b.t === 'talk')
    // Like the first edition, lessons 5 (family tree) and 7 (reading) have none.
    if (l.n !== 5 && l.n !== 7) assert.ok(talks.length >= 1, `lesson ${l.n} has a conversation`)
    for (const b of talks) for (const line of b.lines) assert.match(line, /^[A-Z][\w .']{0,18}: \S/, `lesson ${l.n}: ${line}`)
    for (const b of blocks(l.blocks)) {
      if (b.t === 'cards') for (const [icon, en, ar] of b.items) assert.ok(icon && en && ar, `lesson ${l.n}: card ${en}`)
      if (b.t === 'pairs') for (const [en] of b.items) assert.ok(en, `lesson ${l.n}: pair`)
    }
  }
})

test('the Starter comes before Lesson 1: S1–S8, then its review, each with its own label', () => {
  assert.equal(LEVEL1_STARTER.length, 8)
  assert.deepEqual(LEVEL1_STARTER.map(l => l.tag), [1, 2, 3, 4, 5, 6, 7, 8].map(n => `Starter ${n}`))
  const all = [...LEVEL1_STARTER, STARTER_REVIEW, ...LEVEL1_REVIEWS.map(r => r.lesson)]
  const numbers = all.map(l => l.n)
  assert.equal(new Set(numbers).size, numbers.length)
  for (const n of numbers) assert.ok(n > 100, `extra page ${n} must not take a lesson number (QR links use 1–19)`)
})

test('a review after every three lessons from Lesson 7, and every exercise has its answers', () => {
  assert.deepEqual(LEVEL1_REVIEWS.map(r => r.after), [9, 12, 15, 19])
  for (const l of [...LEVEL1_STARTER, STARTER_REVIEW, ...LEVEL1_REVIEWS.map(r => r.lesson), ...LEVEL1_V2_LESSONS]) {
    for (const b of blocks(l.blocks)) if (b.t === 'exercise') for (const it of b.items) assert.ok(it.q && it.a, `${l.tag ?? l.n}: ${b.title}`)
  }
})

test('Starter exercises are on a page of their own, after the words they practise', () => {
  for (const l of LEVEL1_STARTER) {
    const first = l.blocks.findIndex(b => b.t === 'exercise')
    const lastBreak = l.blocks.findLastIndex(b => b.t === 'pageBreak')
    assert.ok(lastBreak >= 0 && first > lastBreak, `${l.tag}: an exercise shares a page with the lesson`)
  }
})

test('three speaking pages after every five lessons, conversation only', () => {
  assert.deepEqual(LEVEL1_TALKS.map(t => t.after), [5, 10, 15, 20, 25])
  for (const { lesson } of LEVEL1_TALKS) {
    assert.equal(lesson.blocks.filter(b => b.t === 'pageBreak').length, 2, lesson.tag)
    assert.ok(!lesson.blocks.some(b => b.t === 'exercise'), lesson.tag)
    for (const b of lesson.blocks) if (b.t === 'script') for (const line of b.lines) assert.match(line, /^[A-Z][\w .']{0,18}: \S/, `${lesson.tag}: ${line}`)
  }
  // The first set stays within the rule of Lessons 1–6: no "What's his name?" style questions.
  assert.doesNotMatch(JSON.stringify(LEVEL1_TALKS[0]), /How old (is|are) (he|she|they)|What'?s (his|her|their)/i)
})

test('a three-step test after each of Lessons 1–19, every choice offering its answer', () => {
  assert.deepEqual(LEVEL1_TESTS.map(t => t.after), Array.from({ length: 19 }, (_, i) => i + 1))
  for (const { lesson } of LEVEL1_TESTS) {
    const exercises = lesson.blocks.filter(b => b.t === 'exercise')
    assert.equal(exercises.length, 3, lesson.tag)
    for (const it of exercises.flatMap(b => b.items)) {
      assert.ok(it.q && it.a, `${lesson.tag}: ${it.q}`)
      if (it.options) assert.ok(it.options.includes(it.a), `${lesson.tag}: ${it.q} lacks "${it.a}"`)
    }
  }
})

test('lessons 1–6 ask about "I / you / your" only (conversations are as recorded)', () => {
  const thirdPerson = /\bHow old (is|are) (he|she|they|your)\b|\bWhat'?s? (is )?(his|her|their) (name|job|number|phone|nationality)\b|\bhe \/ she\b|\bhis \/ her\b/i
  for (const l of LEVEL1_V2_LESSONS.filter(l => l.n <= 6)) {
    for (const b of blocks(l.blocks)) {
      const asked = b.t === 'qa' ? b.rows.flat() : b.t === 'formula' ? [...b.cols.flat(), b.note ?? ''] : b.t === 'bullets' ? b.items : b.t === 'boxes' ? b.items.flatMap(x => x.lines) : []
      for (const s of asked) assert.doesNotMatch(s ?? '', thirdPerson, `lesson ${l.n}: ${s}`)
    }
  }
})

test('the corrections hold: no insulting words, no "I have 25 years"', () => {
  const text = JSON.stringify(LEVEL1_V2_LESSONS)
  for (const bad of ['Stupid', 'Ugly', '- Fat', 'I have 25 years old', 'Nibling']) {
    const shown = text.split(bad).length - 1
    // "ugly / stupid / fat" may appear only in the tip that says to avoid them.
    assert.ok(shown === 0, `"${bad}" appears ${shown}×`)
  }
})
