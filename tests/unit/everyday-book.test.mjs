import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { AVATARS, AWAITING_PHOTOS, EVERYDAY_UNITS, KEY_LINES, keyLines, markRegex, EXTRAS, OPENERS, REVIEWS, buildEverydayBook, photoOf, photoSlug, split, sortKey, wordList, LINES_PER_PAGE, ONE_COLUMN_LINES, VOCAB_PER_PAGE } from '../../src/data/everyday-book/index.ts'

const AR = /[؀-ۿ]/

test('the book keeps its 19 units, in order', () => {
  assert.deepEqual(EVERYDAY_UNITS.map(u => u.n), Array.from({ length: 19 }, (_, i) => i + 1))
})

test('every unit has its four parts, complete and translated', () => {
  for (const u of EVERYDAY_UNITS) {
    const at = `unit ${u.n}`
    assert.equal(u.vocab.length, 16, `${at}: ${u.vocab.length} words`)
    for (const [icon, en, ar] of u.vocab) {
      assert.ok(icon && !/[A-Za-z]/.test(icon), `${at}: picture for "${en}"`)
      assert.ok(en && !AR.test(en), `${at}: "${en}"`)
      assert.ok(AR.test(ar), `${at}: Arabic for "${en}"`)
    }
    assert.equal(u.expressions.length, 8, `${at}: ${u.expressions.length} expressions`)
    for (const [q, a, qAr, aAr] of u.expressions) {
      assert.ok(q && a && AR.test(qAr) && AR.test(aAr), `${at}: ${q} / ${a}`)
    }
    assert.ok(u.talk.length >= 12 && u.talk.length <= 16, `${at}: conversation of ${u.talk.length} lines (one page, one column)`)
    for (const line of u.talk) assert.match(line, /^[A-Z][A-Za-z ]{1,18}: \S/, `${at}: "${line}" names its speaker`)
    assert.ok(u.reading.title && u.reading.body.length >= 3, `${at}: reading`)
    assert.equal(u.yours.length, 3, `${at}: three «Make it yours» tasks`)
    // The Arabic half is printed right to left: English words inside it would scramble the line.
    for (const t of u.yours) assert.ok(!/[A-Za-z]/.test(t.split(' - ')[1] ?? 'x'), `${at}: "${t}"`)
  }
})

test("the first version's wrong labels are gone", () => {
  const all = EVERYDAY_UNITS.flatMap(u => u.vocab.map(([, en, ar]) => `${en}=${ar}`))
  for (const bad of ['tonight=أسود', 'cash=فحص طبي', 'next to=آلة التذاكر', 'bread=سلطة', 'card=تنظيف', 'Get ouf of bed']) {
    assert.ok(!all.some(x => x.startsWith(bad) || x.includes(bad)), bad)
  }
  // the kitchen unit no longer carries the café's lines, the hotel has a real conversation
  assert.ok(!EVERYDAY_UNITS[2].expressions.some(([q]) => q.includes('menu')))
  assert.ok(EVERYDAY_UNITS[16].talk.length >= 12)
})

test('pages: long parts are split evenly, every page is numbered once', () => {
  assert.deepEqual(split(Array.from({ length: 15 }), 12).map(p => p.length), [8, 7])
  assert.deepEqual(split(Array.from({ length: 27 }), 26).map(p => p.length), [14, 13])
  assert.deepEqual(split(Array.from({ length: 10 }), 12).map(p => p.length), [10])
  const { pages, pageNo, stats } = buildEverydayBook()
  assert.equal(pages[0].kind, 'contents')   // no welcome, how-to, study plan or progress pages before Unit 1
  assert.equal(pages[1].kind, 'blank')   // a blank page after the contents, so Unit 1 opens on a right-hand page
  assert.equal(pages[2].kind, 'opener')
  pages.forEach((p, i) => assert.equal(pageNo(p), i + 1))
  for (const u of EVERYDAY_UNITS) {
    const own = pages.filter(p => p.unit === u.n)
    assert.deepEqual(own.slice(0, 2).map(p => p.kind), ['opener', 'vocab'])
    assert.equal(own.at(-1).kind, 'check')   // the reading check closes the unit
    assert.equal(own.filter(p => p.kind === 'reading').length, 1)
    assert.equal(own.filter(p => p.kind === 'vocab').length, 1)   // the unit's one vocabulary page
    assert.equal(own.filter(p => p.kind === 'expressions').length, 1)   // eight picture cards
    assert.equal(own.filter(p => p.kind === 'talk').length, 1)
    // one page: one column while short, two columns when longer; two pages: one column each
    const scripts = own.filter(p => p.kind === 'talk').map(p => p.blocks.find(b => b.t === 'script'))
    for (const s of scripts) assert.equal(s.cols ?? 1, scripts.length === 1 && s.lines.length > ONE_COLUMN_LINES ? 2 : 1, `unit ${u.n}`)
  }
  // the contents page points at each unit's opener, the reviews, the answer key and the word list
  const contents = pages.find(p => p.kind === 'contents')
  const grid = contents.blocks.find(b => b.t === 'grid')
  const rows = grid.rows.slice(1)
  for (const row of rows.filter(r => r.cells[0])) {
    const n = Number(row.cells[0])
    assert.equal(pages[Number(row.cells[3]) - 1].unit, n)
    assert.equal(pages[Number(row.cells[3]) - 1].kind, 'opener')
  }
  const first = r => Number(r.cells[3].split(' · ')[0])
  assert.deepEqual(rows.filter(r => !r.cells[0]).map(r => pages[first(r) - 1].kind), ['review', 'key', 'wordlist'])
  const reviewsRow = rows.find(r => r.cells[1].includes('Reviews'))
  assert.deepEqual(reviewsRow.cells[3].split(' · ').map(Number), pages.flatMap((p, i) => (p.kind === 'review' ? [i + 1] : [])))
  // sixteen words on every vocabulary page
  for (const p of pages.filter(p => p.kind === 'vocab')) assert.equal(p.blocks.find(b => b.t === 'tiles').items.length, 16, p.titleEn)
  assert.equal(pages.at(-1).kind, 'wordlist')
  assert.ok(stats.words > 220 && stats.expressions > 150, JSON.stringify(stats))
  assert.equal(stats.words, wordList().length)   // the cover's «N+ words» is what the word list shows
})

test('every unit opens with three goals and a tip, in both languages', () => {
  for (const u of EVERYDAY_UNITS) {
    const o = OPENERS[u.n]
    assert.ok(o, `unit ${u.n} has an opener`)
    assert.equal(o.canDo.length, 3, `unit ${u.n}`)
    for (const [en, ar] of o.canDo) assert.ok(en && !AR.test(en) && AR.test(ar), `unit ${u.n}: ${en}`)
    assert.ok(o.tip.en && !AR.test(o.tip.en) && AR.test(o.tip.ar), `unit ${u.n}: tip`)
    // An Arabic line ending on an English word prints its full stop on the wrong side.
    assert.match(o.tip.ar, /[؀-ۿ][^A-Za-z؀-ۿ]*$/, `unit ${u.n}: the tip's Arabic ends in Arabic`)
  }
})

test('every unit has its notice, six extra words, a tip, and four reading questions', () => {
  const endsArabic = s => /[؀-ۿ][^A-Za-z؀-ۿ]*$/.test(s)
  for (const u of EVERYDAY_UNITS) {
    const x = EXTRAS[u.n], at = `unit ${u.n}`
    assert.ok(x, at)
    assert.ok(x.notice.length >= 3 && x.tip.length >= 2 && x.readNotice.length >= 3, at)
    assert.equal(x.questions.length, 4, at)
    assert.equal(x.yourTurn.length, 3, at)
    for (const q of x.yourTurn) assert.match(q, /^[A-Z][^؀-ۿ]*\byou(r)?\b[^؀-ۿ]*\?$/, `${at}: "${q}" asks about the student`)
    for (const q of x.questions) assert.match(q, /^[A-Z][^؀-ۿ]*\?$/, `${at}: "${q}"`)
    assert.equal(x.extra.length, 12, at)
    const taught = new Set(u.vocab.map(([, en]) => en.toLowerCase()))
    for (const [icon, en, ar] of x.extra) {
      assert.ok(icon && !/[A-Za-z]/.test(icon) && !AR.test(en) && AR.test(ar), `${at}: ${en}`)
      assert.ok(!taught.has(en.toLowerCase()), `${at}: "${en}" is already in the vocabulary`)
    }
    // "English - العربية" lines and Arabic lines: the Arabic must end in Arabic, or its full stop flips sides.
    for (const line of [...x.notice, ...x.tip]) {
      const ar = AR.test(line.charAt(0)) ? line : line.split(' - ')[1]
      if (ar) assert.ok(endsArabic(ar), `${at}: "${line}"`)
    }
  }
})

test('every word has a picture (a drawing, or its photograph, or is awaiting one), and every kept photograph is a word', () => {
  const root = new URL('../../public', import.meta.url)
  const want = new Set()
  const has = path => ['webp', 'png', 'jpg'].some(ext => existsSync(new URL(`.${path.replace(/\.webp$/, `.${ext}`)}`, root + '/')))
  for (const u of EVERYDAY_UNITS) {
    for (const [, en] of u.vocab) {
      const path = photoOf(u.n, en), photo = `/everyday-book/vocab/u${String(u.n).padStart(2, '0')}/${photoSlug(en)}.webp`
      want.add(photo.replace(/\.webp$/, ''))   // a photograph a drawing replaced stays on file, not an orphan
      assert.ok(has(path) || has(photo) || AWAITING_PHOTOS.includes(`${u.n}:${en}`), `unit ${u.n}: no picture for "${en}" (${path})`)
    }
  }
  for (const key of AWAITING_PHOTOS) {
    const [n, en] = key.split(':')
    assert.ok(EVERYDAY_UNITS[n - 1].vocab.some(([, w]) => w === en), `awaiting "${key}" is a word of its unit`)
  }
  const dir = new URL('../../public/everyday-book/vocab/', import.meta.url)
  const files = readdirSync(dir).flatMap(d => readdirSync(new URL(`${d}/`, dir)).map(f => `/everyday-book/vocab/${d}/${f}`))
  assert.deepEqual(files.filter(f => !want.has(f.replace(/\.(webp|png|jpg)$/, ''))), [], 'photos no word uses')
})

test('conversations: every speaker has a face, a few key sentences, the unit words marked', () => {
  const { pages } = buildEverydayBook()
  for (const u of EVERYDAY_UNITS) {
    const k = keyLines(u)
    assert.ok(k.length >= 1 && k.length <= KEY_LINES, `unit ${u.n}: ${k.length} key sentences`)
    const re = markRegex(u)
    assert.ok(u.talk.some(l => new RegExp(re.source, 'i').test(l.replace(/^[^:]+:\s/, ''))), `unit ${u.n}: some vocabulary is marked`)
    // the two-page split keeps every key sentence, on the right line
    const scripts = pages.filter(p => p.unit === u.n && p.kind === 'talk').map(p => p.blocks.find(b => b.t === 'script'))
    const shown = scripts.flatMap(s => s.keys.map(i => s.lines[i]))
    assert.deepEqual(shown, k.map(i => u.talk[i]), `unit ${u.n}`)
  }
  // words with an everyday second sense are not marked ("I'll call you back")
  assert.ok(!markRegex(EVERYDAY_UNITS[10]).test('I will call you back'))
})

test('each review has three quizzes, and the answer key answers them all', () => {
  const { pages, exNo } = buildEverydayBook()
  const reviews = pages.filter(p => p.kind === 'review')
  assert.equal(reviews.length, REVIEWS.length)
  const letters = []
  for (const r of reviews) {
    const ex = r.blocks.filter(b => b.t === 'exercise')
    assert.equal(ex.length, 3, r.titleEn)
    const [words, replies, order] = ex
    assert.ok(words.items.length >= 8 && replies.items.length >= 4 && order.items.length >= 3, r.titleEn)
    for (const it of words.items) assert.ok(AR.test(it.q) && it.q.endsWith('= ___') && it.a && !AR.test(it.a), it.q)
    for (const it of replies.items) {
      assert.equal(it.options.length, 3, it.q)
      const [letter, text] = [it.a[0], it.a.slice(3)]
      assert.equal(it.options['abc'.indexOf(letter)], text, it.q)
      letters.push(letter)
    }
    for (const it of order.items) {
      const said = it.a.replace(/[.!?]$/, '').toLowerCase().split(' ').sort().join(' ')
      assert.equal(it.q.toLowerCase().split(' / ').sort().join(' '), said, it.q)
      assert.notEqual(it.q.replaceAll(' / ', ' ').toLowerCase(), it.a.replace(/[.!?]$/, '').toLowerCase(), `${it.q} is not mixed`)
    }
  }
  assert.ok(new Set(letters).size === 3, `right replies are spread over a, b and c (${letters.join('')})`)
  // the key: every reading has its four answers, every review exercise its line, numbered as in the reviews
  const key = pages.filter(p => p.kind === 'key').flatMap(p => p.blocks.filter(b => b.t === 'key').flatMap(b => b.items))
  for (const u of EVERYDAY_UNITS) {
    const row = key.find(k => k.label.startsWith(`Unit ${String(u.n).padStart(2, '0')} `))
    assert.ok(row && row.answers.length === 11 && row.answers.every(Boolean), `unit ${u.n} reading answers`)
    assert.equal(pages[Number(row.label.split('p. ')[1]) - 1].kind, 'check')
  }
  for (const [b, n] of exNo) {
    const row = key.find(k => k.label.startsWith(`Ex. ${n} `))
    assert.deepEqual(row.answers, b.items.map(it => it.a))
  }
})

test('the word list holds every word once, A to Z, with the units it is taught in', () => {
  const list = wordList()
  const all = EVERYDAY_UNITS.flatMap(u => u.vocab.map(([, en]) => en.toLowerCase()))
  assert.equal(list.length, new Set(all).size)
  const keys = list.map(w => sortKey(w.en))
  assert.deepEqual(keys, [...keys].sort((a, b) => a.localeCompare(b)))
  for (const w of list) {
    for (const n of w.units) assert.ok(EVERYDAY_UNITS[n - 1].vocab.some(([, en]) => en.toLowerCase() === w.en.toLowerCase()), `${w.en} in unit ${n}`)
  }
  const { pages } = buildEverydayBook()
  assert.equal(pages.filter(p => p.kind === 'wordlist').flatMap(p => p.words).length, list.length)
})

test('vocabulary in context: three patterns a unit, each with four drawn alternatives that fit the slot', async () => {
  const { PATTERNS } = await import('../../src/data/everyday-book/context.ts')
  const { BOOK_PICTURES } = await import('../../src/data/book-pictures.ts')
  for (const u of EVERYDAY_UNITS) {
    const ps = PATTERNS[u.n]
    assert.equal(ps.length, 3, `unit ${u.n}: three patterns`)
    for (const p of ps) {
      assert.ok(p.q.includes(p.slot), `unit ${u.n}: "${p.slot}" is in "${p.q}"`)
      assert.ok(BOOK_PICTURES.has(p.pic), `unit ${u.n}: drawing ${p.pic}`)
      assert.equal(p.options.length, 4)
      for (const [en, ar, pic] of p.options) assert.ok(en && ar && BOOK_PICTURES.has(pic), `unit ${u.n}: option ${en} (${pic})`)
      assert.equal(new Set(p.options.map(o => o[0])).size, 4, `unit ${u.n}: four different options`)
    }
  }
})

test('conversations alternate speakers, so nobody answers themselves', () => {
  for (const u of EVERYDAY_UNITS) {
    const who = u.talk.map(l => l.split(':')[0])
    who.forEach((w, i) => { if (i) assert.notEqual(w, who[i - 1], `unit ${u.n} line ${i + 1}: ${w} speaks twice in a row`) })
  }
})

test('readings are plain texts: no named people, no first person', () => {
  for (const u of EVERYDAY_UNITS) {
    const text = u.reading.body.join(' ')
    assert.ok(!/\b(I|my|me|we|our)\b/.test(text.replace(/"[^"]*"/g, '')), `unit ${u.n}: first person outside quotes`)
    assert.ok(u.reading.body.length >= 3 && text.split(' ').length >= 70, `unit ${u.n}: three paragraphs, 70+ words`)
  }
})
