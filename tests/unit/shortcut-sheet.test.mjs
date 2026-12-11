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
  assert.equal(sheetFileName('all'), 'english-shortcut-my-30-days.pdf')
})

test('Shortcut sheet: the index lists each word once, A–Z, with every day it came in', () => {
  const ix = wordIndex()
  assert.equal(new Set(ix.map(w => w.en.toLowerCase())).size, ix.length)
  const sorted = [...ix].sort((a, b) => a.en.localeCompare(b.en, 'en', { sensitivity: 'base' }))
  assert.deepEqual(ix.map(w => w.en), sorted.map(w => w.en))
  assert.deepEqual(ix.find(w => w.en === 'friend').days, [1, 24])
})

test('Shortcut sheet: a day carries its words, expressions, whole conversation and the speech with the name and city', () => {
  const html = sheetHtml(25, { origin: 'https://x.test', owner: '<b>Sara</b>', city: 'Rabat', qr: () => '<svg></svg>' })
  assert.equal(html.match(/<section class="page day"/g).length, 1)
  assert.equal(html.match(/<section class="page cont"/g).length, 1)
  for (const t of ['yesterday', 'play football', 'What did you do yesterday?', 'Yes, it was a very good day.', 'My speech', 'https://x.test/books/lakaart/pictures/']) assert.ok(html.includes(t), t)
  assert.ok(sheetHtml(29, { origin: 'https://x.test', owner: 'Sara', city: 'Rabat', qr: () => '<svg></svg>' }).includes('I live in Rabat.'))
  assert.ok(html.includes('&lt;b&gt;Sara&lt;/b&gt;') && !html.includes('<b>Sara</b>'))
  assert.equal(sheetFileName(7), 'english-shortcut-day-07.pdf')
  assert.ok(html.includes('Hamza El Qasraoui') && html.includes('الأستاذ'))
  const all = sheetHtml('all', { origin: 'https://x.test', qr: () => '' })
  assert.equal(all.match(/<section class="page day"/g).length, 30)
  assert.equal(all.match(/<section class="page"/g).length, Math.ceil(wordIndex().length / 120))
})
