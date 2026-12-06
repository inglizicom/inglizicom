import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bindBook, buildLevel1Pages, sideOf } from '../../src/data/level1-book-pages.ts'

const { pages } = buildLevel1Pages(2, 'level1', n => `https://example.test/${n}`)
const book = bindBook(pages)
// Sheet sides count from 1; odd ones are the fronts of the leaves.
const front = i => (i + 1) % 2 === 1

test('both covers have a blank inside and the book folds in fours', () => {
  assert.equal(book[0].kind, 'cover-front')
  assert.equal(book[1].kind, 'blank')
  assert.equal(book.at(-2).kind, 'blank')
  assert.equal(book.at(-1).kind, 'cover-back')
  assert.equal(book.length % 4, 0)
})

test('the contents face each other', () => {
  const first = book.findIndex(s => s.kind === 'contents')
  // Bound on the right: the first contents page lies on the right, the second facing it.
  assert.equal(sideOf(first + 1), 'right')
  assert.equal(sideOf(first + 2), 'left')
  assert.equal(book[first + 1].kind, 'contents')
})

test('every unit and the answer key start a new leaf', () => {
  book.forEach((s, i) => {
    if (s.kind === 'page' && (s.page.divider || s.page.key === 'answer-key-0')) assert.ok(front(i), s.page.filename)
  })
})

test('no page is lost or reordered', () => {
  assert.deepEqual(book.flatMap(s => (s.kind === 'page' ? [s.page.key] : [])), pages.map(p => p.key))
})
