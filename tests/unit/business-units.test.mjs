import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

/** English for Work, final structure: every unit is five pages of fixed size, and the lead character is Hamza El Qasraoui. */
const units = JSON.parse(readFileSync(new URL('../../src/data/business-book/general/units.json', import.meta.url), 'utf8'))

test('36 units in order: 23 at A0-A2, then B1 (charts, workplaces, verbs, adjectives, phrasal verbs, people, teams)', () => {
  assert.equal(units.length, 36)
  units.forEach((u, i) => assert.equal(u.n, i + 1))
})

test('each unit has the fixed page content', () => {
  for (const u of units) {
    assert.equal(u.vocab.length, 20, `unit ${u.n} vocabulary`)
    assert.equal(u.inUse.length, 10, `unit ${u.n} sentences`)
    assert.equal(u.qa.length, 8, `unit ${u.n} questions`)
    assert.equal(u.scenes.length, 3, `unit ${u.n} scenes`)
    assert.equal(u.talk.length, 12, `unit ${u.n} conversation`)
    assert.equal(u.parts.length, 3, `unit ${u.n} speech`)
    assert.ok(u.titleAr && u.situationAr, `unit ${u.n} Arabic`)
  }
})

test('every sentence marks at least one unit word and each vocabulary word is unique in its unit', () => {
  for (const u of units) {
    for (const s of u.inUse) assert.match(s.en, /\*\*[^*]+\*\*/, `unit ${u.n}: ${s.en}`)
    const words = u.vocab.map(w => w.en.toLowerCase())
    assert.equal(new Set(words).size, words.length, `unit ${u.n} repeats a word`)
  }
})

test('the old placeholder name never comes back: the lead is Hamza El Qasraoui', () => {
  const all = JSON.stringify(units)
  assert.ok(!/Karim|Alami|العلمي/.test(all))
  assert.ok(all.includes('Hamza El Qasraoui'))
})

test('the speech is about a minute: 85 to 135 words, and 140 to 215 in the B1 units (24+)', () => {
  for (const u of units) {
    const n = u.parts.map(p => p.en).join(' ').split(/\s+/).length
    const [lo, hi] = u.n >= 24 ? [140, 215] : [85, 135]
    assert.ok(n >= lo && n <= hi, `unit ${u.n} speech has ${n} words`)
  }
})

test('B1 units do not reuse a vocabulary word from the units before them', () => {
  const seen = new Set()
  for (const u of units) {
    for (const w of u.vocab) {
      const k = w.en.toLowerCase()
      if (u.n >= 24) assert.ok(!seen.has(k), `unit ${u.n}: "${k}" already taught`)
    }
    u.vocab.forEach(w => seen.add(w.en.toLowerCase()))
  }
})

test('every B1 unit (24+) has a sixth page: six patterns and four common mistakes, and earlier units have none', () => {
  for (const u of units) {
    if (u.n >= 24) {
      assert.equal(u.focus?.length, 6, `unit ${u.n} focus`)
      assert.equal(u.watch?.length, 4, `unit ${u.n} mistakes`)
      for (const f of u.focus) assert.ok(f.en && f.ar && f.ex && f.exAr, `unit ${u.n} focus complete`)
      for (const w of u.watch) assert.ok(w.wrong && w.right && w.ar && w.wrong !== w.right, `unit ${u.n} mistake complete`)
    } else assert.ok(!u.focus && !u.watch, `unit ${u.n} stays five pages`)
  }
})
