/** English Shortcut: what the writing step asks for from the speech, and how the conversations grow. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { speechOf, speechTitle, speechToWrite } from '../../src/data/shortcut/speeches.ts'
import jitiPkg from 'jiti'

/* content.ts imports without extensions, which plain type stripping cannot follow. */
const createJiti = jitiPkg.createJiti ?? jitiPkg
const { CONTENT } = await createJiti(import.meta.url).import('../../src/data/shortcut/content.ts')

test('Shortcut speeches: thirty different talks, growing from 5 to 12 lines, each with a title', () => {
  const seen = new Set()
  let prev = 0
  for (let d = 1; d <= 30; d++) {
    const t = speechOf(d, 'Sara', 'Rabat')
    assert.ok(t.length >= 5 && t.length <= 12, `lines, day ${d}`)
    assert.ok(t.length >= prev, `a talk never gets shorter, day ${d}`)
    prev = t.length
    for (const l of t) { assert.ok(l.en && l.ar, `both languages, day ${d}`); assert.ok(!l.en.includes('{'), `filled, day ${d}`) }
    const key = t.map(l => l.en).join('|')
    assert.ok(!seen.has(key), `day ${d} repeats an earlier talk`)
    seen.add(key)
    assert.ok(speechTitle(d)[0] && speechTitle(d)[1], `title, day ${d}`)
  }
  assert.equal(speechOf(1, 'Sara', 'Rabat')[0].en, 'Hello, my name is Sara.')
  assert.equal(speechOf(30, 'Sara', 'Rabat').length, 12)
})

test('Shortcut speeches: the writing step asks for the whole speech on day 1 and review days only', () => {
  assert.deepEqual(speechToWrite(1, 'Sara', 'Rabat'), { whole: true, lines: speechOf(1, 'Sara', 'Rabat') })
  for (const d of [6, 12, 18, 24, 30]) assert.equal(speechToWrite(d, 'Sara', 'Rabat').lines.length, speechOf(d, 'Sara', 'Rabat').length)
  for (const d of [2, 3, 4, 5, 7, 25]) assert.equal(speechToWrite(d, 'Sara', 'Rabat').lines.length, 0)
})

test('Shortcut days grow: 8 words and 6 lines in week 1, 10 and 8 on days 7–18, 12 and 10 after; every word drawn; A and B alternate', () => {
  CONTENT.forEach((c, i) => {
    const day = i + 1
    assert.equal(c.words.length, day >= 19 ? 12 : day >= 7 ? 10 : 8, `words, day ${day}`)
    assert.equal(c.talk.length, day >= 19 ? 10 : day >= 7 ? 8 : 6, `lines, day ${day}`)
    for (const w of c.words) assert.ok(w.img, `drawing for ${w.en}, day ${day}`)
    c.talk.forEach((l, k) => assert.equal(l.who, k % 2 ? 'B' : 'A'))
  })
})

test('Shortcut expressions grow: 5 a day in week 1, 6 on days 7–18, 7 from day 19', async () => {
  const { DAYS } = await createJiti(import.meta.url).import('../../src/data/shortcut/days.ts')
  DAYS.forEach(d => assert.equal(d.sentences.length, d.day >= 19 ? 7 : d.day >= 7 ? 6 : 5, `day ${d.day}`))
})
