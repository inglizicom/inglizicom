// VIIZA Student's Book (conversation edition): every unit has the same shape,
// and nothing is long enough to push a printed page past its foot.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { UNITS } from '../../src/data/viiza-speaking/index.ts'
import { PARTS } from '../../src/data/viiza-speaking/plan.ts'
import { REVIEWS } from '../../src/data/viiza-speaking/reviews.ts'

const plain = s => s.replace(/[{}]/g, '')

test('units are in the planned order, each once', () => {
  const planned = PARTS.flatMap(p => p.units)
  assert.deepEqual(UNITS.map(u => u.n), planned)
})

test('every unit has the ten pages worth of material', () => {
  for (const u of UNITS) {
    const at = what => `unit ${u.n}: ${what}`
    const count = (what, list, min, max = min) => assert.ok(list.length >= min && list.length <= max, at(`${what}: ${list.length}`))
    count('outcomes', u.outcomes, 4)
    count('stand', u.stand, 5)
    count('talkFirst', u.talkFirst, 3)
    count('voices', u.voices, 4)
    count('voiceTasks', u.voiceTasks, 3)
    count('survey', u.survey, 4)
    count('word groups', u.words, 3)
    for (const g of u.words) count(g.group, g.items, 7)
    count('collocations', u.collocations, 9)
    count('functions', u.functions, 10)
    count('linkers', u.linkers, 6)
    count('mistakes', u.mistakes, 4)
    count('talks', u.talks, 4)
    count('cards', u.cards, 6)
    count('react', u.react, 4)
    count('decide items', u.decide.items, 6)
    count('mission points', u.mission.points, 4)
    count('check', u.check, 5)
    for (const side of [u.debate.a, u.debate.b]) { count('debate points', side.points, 4); count('debate useful', side.useful, 3) }
  }
})

test('conversations fit their page and their notes point at a line', () => {
  for (const u of UNITS) for (const t of u.talks) {
    const at = what => `unit ${u.n}, ${t.title}: ${what}`
    assert.ok(t.lines.length >= 14 && t.lines.length <= 20, at(`${t.lines.length} lines`))
    assert.ok(t.lines.filter(([, text]) => plain(text).length > 66).length <= 5, at('too many long lines'))
    for (const [who, text] of t.lines) assert.ok(who.length <= 9 && plain(text).length <= 96, at(`${who}: ${text}`))
    assert.ok(t.notes.length >= 3 && t.notes.length <= 6, at(`${t.notes.length} notes`))
    for (const n of t.notes) assert.ok(n.line < t.lines.length && n.head.length <= 30 && n.text.length <= 44, at(`note ${n.head}: ${n.text}`))
    assert.equal(t.reply.length, 3, at('replies'))
    assert.ok(t.after.length >= 2 && t.after.length <= 3, at('tasks'))
  }
})

test('short fields stay short', () => {
  for (const u of UNITS) {
    const max = (what, s, n) => assert.ok(plain(s).length <= n, `unit ${u.n}: ${what} is ${plain(s).length} > ${n}: ${s}`)
    for (const v of u.voices) max('voice', v.text, 200)
    for (const s of u.stand) max('statement', s, 72)
    for (const s of u.survey) max('survey', s, 50)
    for (const [en] of u.outcomes) max('outcome', en, 62)
    for (const g of u.words) for (const [en, ar, ex] of g.items) { max('word', en, 20); max('Arabic', ar, 22); max('example', ex, 50) }
    for (const [en] of u.collocations) max('collocation', en, 23)
    for (const f of u.functions) { max('act', f.act, 24); max('informal', f.informal, 27); max('neutral', f.neutral, 34); max('formal', f.formal, 46) }
    for (const [p, , ex] of u.linkers) { max('linker', p, 24); max('linker example', ex, 44) }
    for (const [w, r] of u.mistakes) { max('mistake', w, 42); max('right', r, 42) }
    for (const c of u.cards) max('card', c, 66)
    for (const s of u.react) max('react', s, 60)
    for (const s of [u.roleplay.a, u.roleplay.b]) max('role', s, 180)
  }
})

test('marked language has matching braces', () => {
  for (const u of UNITS) {
    const texts = [...u.voices.map(v => v.text), ...u.talks.flatMap(t => t.lines.map(l => l[1]))]
    for (const s of texts) assert.match(s, /^(?:[^{}]|\{[^{}]+\})*$/, `unit ${u.n}: ${s}`)
  }
})

test('every part closes with a review that gives nothing away', () => {
  assert.deepEqual(REVIEWS.map(r => r.part), PARTS.map(p => p.n))
  for (const r of REVIEWS) {
    const at = what => `review ${r.part}: ${what}`
    assert.ok(r.lines.length >= 24 && r.lines.length <= 30, at(`${r.lines.length} lines`))
    for (const [who, text] of r.lines) assert.ok(who && who.length <= 9 && text.length <= 82 && !/[{}]/.test(text), at(`${who}: ${text}`))
    assert.equal(r.find.length, 8, at('find'))
    assert.equal(r.situations.length, 8, at('situations'))
    assert.equal(r.mission.points.length, 4, at('mission'))
  }
})

test('every unit has an opening picture, and every picture a unit names is on disk', () => {
  for (const u of UNITS) {
    assert.ok(u.photo, `unit ${u.n}`)
    const all = [u.photo, ...u.voices.map(v => v.photo), ...u.talks.map(t => t.photo)].filter(Boolean)
    for (const p of all) assert.ok(existsSync(new URL(`../../public${p.src}`, import.meta.url)), p.src)
  }
})
