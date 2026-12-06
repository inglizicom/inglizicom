/**
 * The LA KAART workbook as printed pages: every exercise of the Starter and the
 * 25 lessons (the practice pages, the one-page tests, the reviews, and the
 * practice that sits inside Lessons 20–25), with the numbers and answer key the
 * app (/lakart) uses, so "Exercise 37" is the same task on paper and on screen.
 * The course book prints no exercises; they live here. Plain data, no React.
 */
import type { Block, Lesson } from './level1-book.ts'
import { buildLevel1Pages, walk, kaartUrl, type Page, type ContentsEntry } from './level1-book-pages.ts'

const two = (n: number) => String(n).padStart(2, '0')

export function buildWorkbookPages(prefix: string) {
  const full = buildLevel1Pages(2, prefix, n => `https://www.inglizi.com/audio/book/${n}`, { exercises: true })
  const pages: Page[] = []
  let prev = ''
  for (const p of full.pages) {
    if (p.divider) continue
    const isKey = p.key.startsWith('answer-key')
    const exercises = p.lesson.blocks.filter(b => b.t === 'exercise')
    const hasEx = [...walk(p.lesson.blocks)].some(b => b.t === 'exercise')
    if (!isKey && !hasEx) continue
    const head = p.lesson.blocks[0]
    const practice = head?.t === 'banner' && /^(Practice|Test \d|Review \d|Starter Review)/.test(head.title)
    // Practice inside a lesson page (Lessons 20–25): the exercise alone, under its own banner.
    const lesson: Lesson = isKey || practice || !exercises.length ? p.lesson : {
      ...p.lesson,
      blocks: [{ t: 'banner', title: `Practice - ${p.lesson.titleAr}`, icons: ['✏️', '📝'] } as Block, ...exercises],
    }
    const no = pages.length + 1
    pages.push({ ...p, lesson, pageNo: no, label: two(no), filename: `${prefix}-${two(no)}`, first: p.sign !== prev, qr: isKey ? undefined : kaartUrl(p.unit) })
    prev = p.sign
  }
  const contents: ContentsEntry[] = pages.filter(p => p.first).map(p => ({ sign: p.sign, title: p.lesson.titleAr, page: p.label }))
  return { pages, contents, talkNo: full.talkNo, exNo: full.exNo }
}
