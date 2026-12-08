import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildPiirmiWordbookPages } from '../../src/data/piirmi-wordbook.ts'
import { VOCAB_NOTES } from '../../src/data/piirmi-vocab-notes.ts'
import { EXTRA_VOCAB } from '../../src/data/piirmi-vocab-extra.ts'
import { PLUS } from '../../src/data/piirmi-vocab-plus.ts'
import { MORE_WORDS } from '../../src/data/piirmi-vocab-more.ts'
import { EVERYDAY_UNITS } from '../../src/data/everyday-book/index.ts'
import { EXTRAS } from '../../src/data/everyday-book/extras.ts'
import { LAKART_UNITS, unitContent } from '../../src/data/lakart-app.ts'

const AR = /[؀-ۿ]/
const norm = s => s.toLowerCase().replace(/[.?!,’']/g, '').replace(/^(a|an|the|to|some|my|your|a packet of|a bottle of|a jar of|a tin of|a litre of|a glass of) /, '').replace(/\s+/g, ' ').trim()

test('every unit has six word partners and five mistakes, each with an Arabic gloss', () => {
  for (const u of EVERYDAY_UNITS) {
    const n = VOCAB_NOTES[u.n]
    assert.ok(n, `unit ${u.n} has notes`)
    assert.equal(n.partners.length, 6, `unit ${u.n} partners`)
    assert.equal(n.mistakes.length, 5, `unit ${u.n} mistakes`)
    for (const [en, ar] of n.partners) assert.ok(en && AR.test(ar), `unit ${u.n} partner ${en}`)
    for (const [wrong, right, why] of n.mistakes) {
      assert.notEqual(wrong, right, `unit ${u.n}: ${wrong}`)
      assert.ok(AR.test(why), `unit ${u.n} reason for ${wrong}`)
    }
  }
})

test('every unit has three word groups and two sentence groups, all with Arabic', () => {
  for (const u of EVERYDAY_UNITS) {
    const e = EXTRA_VOCAB[u.n]
    assert.ok(e, `unit ${u.n} has extra vocabulary`)
    assert.equal(e.words.length, 3, `unit ${u.n} word groups`)
    assert.equal(e.talk.length, 2, `unit ${u.n} sentence groups`)
    assert.ok(e.words[0].items.length >= 6 && e.words[0].items.every(([, , ex]) => !!ex), `unit ${u.n}: the first group has an example for every word`)
    for (const g of [...e.words, ...e.talk]) for (const [en, ar] of g.items) assert.ok(en && AR.test(ar), `unit ${u.n}: ${en}`)
  }
})

test("the extra words and partners repeat neither the Student's Book, LA KAART nor another unit", () => {
  const book = new Set(), lakart = new Set()
  for (const u of EVERYDAY_UNITS) for (const [, en] of [...u.vocab, ...(EXTRAS[u.n]?.extra ?? [])]) book.add(norm(en))
  for (const u of LAKART_UNITS) for (const w of unitContent(u.n).words) lakart.add(norm(w.en))
  const seen = new Map()
  for (const u of EVERYDAY_UNITS) {
    const mine = [...EXTRA_VOCAB[u.n].words.flatMap(g => g.items.map(i => i[0])), ...MORE_WORDS[u.n].map(p => p[0]), ...(PLUS[u.n]?.words.flat().map(p => p[0]) ?? []), ...VOCAB_NOTES[u.n].partners.map(p => p[0])]
    for (const en of mine) {
      const k = norm(en)
      assert.ok(!book.has(k), `unit ${u.n}: "${en}" is in the Student's Book`)
      assert.ok(!lakart.has(k), `unit ${u.n}: "${en}" is in LA KAART`)
      assert.ok(!seen.has(k), `unit ${u.n}: "${en}" is also in unit ${seen.get(k)}`)
      seen.set(k, u.n)
    }
  }
})

test('the vocabulary book gives each unit its four pages (questions, partners and mistakes share the last), after the how-to and tracker', () => {
  const { pages } = buildPiirmiWordbookPages('t')
  assert.deepEqual(pages.slice(0, 2).map(p => p.key), ['how', 'track'])
  for (const u of EVERYDAY_UNITS) {
    const mine = pages.filter(p => p.unit === u.n).map(p => p.key)
    assert.deepEqual(mine, [`w-${u.n}`, `m-${u.n}`, `s-${u.n}`, PLUS[u.n] ? `q-${u.n}` : `r-${u.n}`])
  }
})

test('every unit has ten more picture words, with Arabic', () => {
  for (const u of EVERYDAY_UNITS) {
    assert.equal(MORE_WORDS[u.n].length, 10, `unit ${u.n}`)
    for (const [en, ar] of MORE_WORDS[u.n]) assert.ok(en && AR.test(ar), `unit ${u.n}: ${en}`)
  }
})

test('every unit is filled to whole rows and carries its question-and-answer page', () => {
  for (const n of EVERYDAY_UNITS.map(u => u.n)) {
    const e = EXTRA_VOCAB[n], p = PLUS[n]
    assert.equal(e.words[0].items.length + p.words[0].length, 8, `unit ${n}: eight picture sentences, four a row`)
    assert.equal(e.words[1].items.length + p.words[1].length, 10, `unit ${n}: ten cards, five a row`)
    assert.equal(e.words[2].items.length + p.words[2].length, 10, `unit ${n}: ten cards, five a row`)
    assert.deepEqual(e.talk.map(g => g.items.length + 1), [6, 6], `unit ${n}: six sentences a group, three a row`)
    assert.equal(p.qa.length, 6)
    for (const [q, a, qAr, aAr] of p.qa) assert.ok(q && a && AR.test(qAr) && AR.test(aAr))
  }
})
