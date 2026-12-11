/** English Shortcut: what the writing step asks for from the speech, and how the conversations grow. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { speechOf, speechToWrite } from '../../src/data/shortcut/speeches.ts'
import jitiPkg from 'jiti'

/* content.ts imports without extensions, which plain type stripping cannot follow. */
const createJiti = jitiPkg.createJiti ?? jitiPkg
const { CONTENT } = await createJiti(import.meta.url).import('../../src/data/shortcut/content.ts')

test('Shortcut writing: the whole speech on day 1 and review days, only new lines otherwise', () => {
  assert.deepEqual(speechToWrite(1, 'Sara', 'Rabat'), { whole: true, lines: speechOf(1, 'Sara', 'Rabat') })
  for (const d of [6, 12, 18, 24, 30]) assert.equal(speechToWrite(d, 'Sara', 'Rabat').lines.length, speechOf(d, 'Sara', 'Rabat').length)
  assert.equal(speechToWrite(2, 'Sara', 'Rabat').lines.length, 0)
  const d4 = speechToWrite(4, 'Sara', 'Rabat')
  assert.equal(d4.whole, false)
  assert.equal(d4.lines.length, 1)
  assert.ok(!speechOf(3, 'Sara', 'Rabat').some(l => l.en === d4.lines[0].en))
})

test('Shortcut conversations grow: 6 lines, 8 from day 19, 10 from day 25, A and B alternating', () => {
  CONTENT.forEach((c, i) => {
    const day = i + 1
    assert.equal(c.talk.length, day >= 25 ? 10 : day >= 19 ? 8 : 6, `day ${day}`)
    c.talk.forEach((l, k) => assert.equal(l.who, k % 2 ? 'B' : 'A'))
  })
})
