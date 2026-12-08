import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { BUSINESS_UNITS, BUSINESS_AVATARS } from '../../src/data/business-book/index.ts'
import { BUSINESS_PLAN } from '../../src/data/business-book/plan.ts'

describe('English for Work: the business book', () => {
  test('every unit of the index is written, in order, with its title', () => {
    assert.equal(BUSINESS_UNITS.length, BUSINESS_PLAN.length)
    BUSINESS_UNITS.forEach((u, i) => { assert.equal(u.n, i + 1); assert.equal(u.titleEn, BUSINESS_PLAN[i].titleEn) })
  })
  test('every unit is complete', () => {
    for (const u of BUSINESS_UNITS) {
      assert.equal(u.vocab.length, 12, `unit ${u.n} words`)
      assert.equal(u.expressions.length, 6, `unit ${u.n} expressions`)
      assert.ok(u.talk.length >= 11, `unit ${u.n} conversation`)
      assert.equal(u.reading.body.length, 3, `unit ${u.n} reading`)
      assert.equal(u.yours.length, 3); assert.equal(u.notice.length, 2); assert.equal(u.tf.length, 3); assert.equal(u.questions.length, 3)
      for (const [pic, en, ar] of u.vocab) assert.ok(pic && en && ar, `unit ${u.n} word ${en}`)
      for (const e of u.expressions) assert.ok(e.every(Boolean), `unit ${u.n} expression`)
    }
  })
  test('every speaker has a face', () => {
    for (const u of BUSINESS_UNITS) for (const l of u.talk) assert.ok(BUSINESS_AVATARS[l.split(':')[0]], `unit ${u.n}: ${l.split(':')[0]}`)
  })
})
