import test from 'node:test'
import assert from 'node:assert/strict'
import { WORD_PACKS, ALL_GAME_WORDS } from '../../src/data/game-words.ts'
import { EMPTY_BOX, markWord } from '../../src/lib/word-box.ts'

test('student games: every pack has twelve complete words, none repeated', () => {
  for (const p of WORD_PACKS) {
    assert.equal(p.words.length, 12, p.id)
    for (const w of p.words) assert.ok(w.en && w.ar, `${p.id}: ${w.en}`)
    assert.equal(new Set(p.words.map(w => w.ar)).size, 12, `${p.id}: two words share a meaning`)
  }
  assert.equal(new Set(ALL_GAME_WORDS.map(w => w.en)).size, ALL_GAME_WORDS.length)
})

test('student games: a word moves between "revise" and "known"', () => {
  const missed = markWord(EMPTY_BOX, 'bread', false)
  assert.deepEqual(missed, { known: [], review: ['bread'] })
  const learnt = markWord(missed, 'bread', true)
  assert.deepEqual(learnt, { known: ['bread'], review: [] })
  assert.deepEqual(markWord(learnt, 'bread', true), learnt)
})

test('every game word has its drawing', async () => {
  const { existsSync } = await import('node:fs')
  const { ALL_GAME_WORDS, wordPicture } = await import('../../src/data/game-words.ts')
  for (const w of ALL_GAME_WORDS) assert.ok(existsSync(`public${wordPicture(w.en)}`), w.en)
})
