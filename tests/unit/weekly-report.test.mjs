import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { buildWeeklyReport, reportHtml, reportWeek, templateParams, verdict } from '../../src/lib/weekly-report.ts'

/*
 * The weekly report sent to students (lib/weekly-report.ts): seven Morocco days
 * ending yesterday; only what happened inside them counts.
 */

const TODAY = '2026-06-15'   // Monday
const rows = (o = {}) => ({
  activity: [], lastActivityAt: null, lessons: [], progress: [], quizzes: [], exams: [], conversations: [], attendance: [], ...o,
})

describe('weekly report', () => {
  it('covers the seven days before today', () => {
    const w = reportWeek(TODAY)
    assert.equal(w.from, '2026-06-08')
    assert.equal(w.to, '2026-06-14')
    assert.equal(w.days.length, 7)
  })

  it('counts days entered by the Morocco day, and ignores today and older weeks', () => {
    const at = created_at => ({ event_type: 'login', entity_title: null, created_at })
    const r = buildWeeklyReport('Sara', TODAY, rows({
      activity: [at('2026-06-08T10:00:00Z'), at('2026-06-08T18:00:00Z'), at('2026-06-09T23:30:00Z'), at('2026-06-01T10:00:00Z'), at('2026-06-15T10:00:00Z')],
      lastActivityAt: '2026-06-09T23:30:00Z',
    }))
    // 23:30 UTC on the 9th is already the 10th in Morocco.
    assert.deepEqual(r.days.filter(d => d.active).map(d => d.date), ['2026-06-08', '2026-06-10'])
    assert.equal(r.daysActive, 2)
    assert.equal(r.daysMissed, 5)
    assert.equal(r.idleDays, 5)
  })

  it('separates what was learned from what was missed, and plans the next lessons', () => {
    const r = buildWeeklyReport('Sara Alaoui', TODAY, rows({
      lessons: [1, 2, 3, 4, 5, 6].map(n => ({ id: `l${n}`, title: `Lesson ${n}` })),
      progress: [
        { lesson_id: 'l1', status: 'completed', opened_at: '2026-05-01T10:00:00Z', completed_at: '2026-05-01T11:00:00Z' },
        { lesson_id: 'l2', status: 'completed', opened_at: '2026-06-09T10:00:00Z', completed_at: '2026-06-09T11:00:00Z' },
        { lesson_id: 'l3', status: 'opened', opened_at: '2026-06-10T10:00:00Z', completed_at: null },
      ],
      quizzes: [{ score: 4, total: 5, passed: true, created_at: '2026-06-09T10:00:00Z' }, { score: 2, total: 5, passed: false, created_at: '2026-06-10T10:00:00Z' }],
      attendance: [
        { status: 'late', starts_at: '2026-06-09T18:00:00Z', title: 'A' },
        { status: 'absent', starts_at: '2026-06-11T18:00:00Z', title: 'B' },
        { status: 'absent', starts_at: '2026-05-11T18:00:00Z', title: 'old' },
      ],
    }))
    assert.deepEqual(r.lessonsDone, ['Lesson 2'])
    assert.deepEqual(r.lessonsUnfinished, ['Lesson 3'])
    assert.deepEqual(r.quizzes, { taken: 2, average: 60, failed: 1 })
    assert.deepEqual(r.classes, { attended: 1, missed: ['B'], excused: 0 })
    assert.deepEqual(r.next, ['Lesson 3', 'Lesson 4', 'Lesson 5'])
    assert.deepEqual(r.progress, { done: 2, total: 6 })
    assert.deepEqual(templateParams(r), ['Sara', '0', '1'])
  })

  it('says so plainly when the student did not come, and escapes names', () => {
    const r = buildWeeklyReport('<b>x</b>', TODAY, rows())
    assert.match(verdict(r), /لم تدخل هذا الأسبوع/)
    assert.equal(r.idleDays, null)
    const html = reportHtml(r)
    assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'))
    assert.ok(!html.includes('<h1><bdi><b>x'))
  })
})
