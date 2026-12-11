/** English Shortcut's day sheets (src/lib/shortcut-sheet.ts): which file a request asks for, the A–Z word index, and the page. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import jitiPkg from 'jiti'

/* The module imports through the @/ alias, which plain type stripping cannot follow. */
const createJiti = jitiPkg.createJiti ?? jitiPkg
const jiti = createJiti(import.meta.url, { alias: { '@': new URL('../../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') } })
const { parseSheet, sheetFileName, sheetHtml, wordIndex } = await jiti.import('../../src/lib/shortcut-sheet.ts')

test('Shortcut sheet: a day 1–30 or the whole notebook, nothing else', () => {
  assert.equal(parseSheet('1'), 1)
  assert.equal(parseSheet('30'), 30)
  assert.equal(parseSheet('all'), 'all')
  for (const bad of ['0', '31', '2.5', 'x', '', null]) assert.equal(parseSheet(bad), null)
  assert.equal(sheetFileName(7), 'english-shortcut-day-07.pdf')
})

test('Shortcut sheet: the index lists each word once, A–Z, with every day it came in', () => {
  const ix = wordIndex()
  assert.equal(new Set(ix.map(w => w.en.toLowerCase())).size, ix.length)
  const sorted = [...ix].sort((a, b) => a.en.localeCompare(b.en, 'en', { sensitivity: 'base' }))
  assert.deepEqual(ix.map(w => w.en), sorted.map(w => w.en))
  assert.deepEqual(ix.find(w => w.en === 'friend').days, [1, 24])
})

test('Shortcut sheet: a day page carries its words, expressions and conversation; the name is escaped', () => {
  const html = sheetHtml(25, { origin: 'https://x.test', owner: '<b>Sara</b>', qr: () => '<svg></svg>' })
  assert.equal(html.match(/class="page"/g).length, 1)
  for (const t of ['yesterday', 'Who won?', 'https://x.test/books/lakaart/pictures/']) assert.ok(html.includes(t), t)
  assert.ok(html.includes('&lt;b&gt;Sara&lt;/b&gt;') && !html.includes('<b>Sara</b>'))
  const all = sheetHtml('all', { origin: 'https://x.test', qr: () => '' })
  assert.equal(all.match(/<section class="page/g).length, 1 + 30 + Math.ceil(wordIndex().length / 120))
})
