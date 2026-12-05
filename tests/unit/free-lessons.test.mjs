import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FREE_LESSONS, LESSON_COUNT, OUTLINE } from '../../src/data/free-lessons.ts'

test('four open lessons, one from each of the first four units', () => {
  assert.deepEqual(FREE_LESSONS.map(l => l.unit), [1, 2, 3, 4])
  assert.equal(new Set(FREE_LESSONS.map(l => l.youtubeId)).size, 4)
  for (const l of FREE_LESSONS) assert.match(l.youtubeId, /^[\w-]{11}$/)
  assert.equal(OUTLINE.length, 14)
  assert.equal(LESSON_COUNT, 31)
})

test('every exercise is well formed and has one right answer', () => {
  for (const l of FREE_LESSONS) {
    assert.ok(l.exercises.length >= 5)
    for (const e of l.exercises) {
      assert.ok(e.ar && e.why)
      if (e.kind === 'choose') {
        assert.equal(new Set(e.choices.map(c => c.toLowerCase())).size, 3, e.q)
        if (e.q.includes('___')) assert.equal(e.q.split('___').length, 2, e.q)
      } else {
        const sentence = e.words.join(' ')
        assert.match(sentence, /^[A-Z].*[.?]$/, sentence)
        // a repeated word would make two taps look alike but count differently
        assert.equal(new Set(e.words).size, e.words.length, sentence)
      }
    }
  }
})
