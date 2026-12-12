import { createHmac } from 'node:crypto'
import { test, expect, type Page } from '@playwright/test'
import { mockSupabase, collectErrors, IDS, STUDENTS } from './mock'

/*
 * The other three surfaces, opened the way people open them:
 *   teacher space (demo data, signed in as a teacher), student space (demo
 *   data, no login), and the public pages. A page passes when it renders its
 *   main content, throws nothing, and fits a phone screen.
 */

/** Compared with the device's width, not window.innerWidth: a phone that zooms
 *  a too-wide page out widens innerWidth too, and the overflow hides. */
async function fits(page: Page) {
  const sw = await page.evaluate(() => document.documentElement.scrollWidth)
  const vw = page.viewportSize()?.width ?? 0
  expect(sw, 'page wider than the screen').toBeLessThanOrEqual(vw + 1)
}

const TEACHER_PAGES: [string, RegExp][] = [
  ['/teacher', /لوحة القيادة|مرحبًا|صباح|مساء/],
  ['/teacher/classes', /حصص/],
  ['/teacher/students', /الطلاب|طلابي/],
  ['/teacher/earnings', /الأرباح والساعات/],
  ['/teacher/leaderboard', /المنافسة|الترتيب/],
  ['/teacher/profile', /ملف/],
  ['/teacher/notifications', /الإشعارات/],
]

test.describe('teacher space (demo)', () => {
  for (const [path, heading] of TEACHER_PAGES) {
    test(path, async ({ page }) => {
      const errors = collectErrors(page)
      await mockSupabase(page, { role: 'teacher' })
      await page.goto(`${path}?demo=1`)
      // The page's own heading, inside <main> — the desktop sidebar repeats the same words but is hidden on phones.
      const main = page.locator('main')
      await expect(main.locator('h1, h2').first()).toBeVisible({ timeout: 90_000 })
      await expect(main).toContainText(heading)
      await page.waitForLoadState('networkidle')
      expect(errors).toEqual([])
      await fits(page)
    })
  }

  test('earnings shows "my payments"', async ({ page }) => {
    await mockSupabase(page, { role: 'teacher' })
    await page.goto('/teacher/earnings?demo=1')
    await expect(page.getByText('دفعاتي')).toBeVisible()
    await expect(page.getByText('مجموع ما توصّلت به')).toBeVisible()
  })
})

// ?_student=1 is the student host for local runs: on the main host, the
// middleware sends any ?demo=1 URL to the CRM.
const STUDENT = '/student-space?_student=1&demo=1&new=1'   // new=1: the redesign (migration 071)

/** The books announcement is shown once per device; this device has seen it. */
const seenBooksNews = (page: Page) => page.addInitScript(() => { localStorage.setItem('inglizi.books_news_v1', '1') })

test.describe('student space (demo)', () => {
  test('home: the next lesson first, the five places, games and books', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await seenBooksNews(page)
    await page.goto(STUDENT)
    await expect(page.getByRole('button', { name: 'ابدأ الدرس' })).toBeInViewport({ timeout: 90_000 })
    const nav = page.locator('nav[aria-label^="القائمة"]:visible')
    for (const place of ['الرئيسية', 'التعلم', 'الألعاب', 'كتبي', 'ملفي']) await expect(nav.getByRole('button', { name: place })).toBeVisible()
    await expect(page.getByText('تصفحها من الداخل واطلب نسختك')).toBeVisible()
    expect(errors).toEqual([])
    await fits(page)
  })

  test('books news: shown once, and it opens the books', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await page.goto(STUDENT)
    const news = page.getByRole('dialog', { name: 'كتبنا المطبوعة' })
    await news.getByRole('button', { name: 'تصفح الكتب' }).click({ timeout: 90_000 })
    await expect(page).toHaveURL(/#books$/)
    await page.getByRole('tab', { name: /PIIRMI/ }).click()
    await expect(page.getByRole('link', { name: /اطلب النسخة المطبوعة/ })).toHaveAttribute('href', /wa\.me\/212707902091/)
    await expect(page.getByRole('link', { name: 'الكتاب التفاعلي' })).toHaveAttribute('href', '/piirmi')
    await fits(page)
    await page.getByRole('button', { name: 'تصفح الكتاب من الداخل' }).click()
    await expect(page.getByRole('dialog', { name: /PIIRMI ENGLISH/ })).toContainText('1 / 6')
    await page.keyboard.press('Escape')
    await page.reload()
    await expect(page.getByRole('tab', { name: /PIIRMI/ })).toBeVisible({ timeout: 90_000 })
    await expect(news).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test("games: the book's units have their own drawn words; missing letters and sentence building play through", async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await seenBooksNews(page)
    await page.goto(`${STUDENT}#games`)
    // the book's unit comes first; the vocabulary book has a card with the same name further down
    await page.getByRole('button', { name: /Lesson 8/ }).first().click({ timeout: 90_000 })

    // missing letters: tapping the bank's letters one by one always ends, because a wrong tap changes nothing
    await page.getByRole('button', { name: /الحرف الناقص/ }).click()
    const letters = page.getByRole('dialog', { name: 'الحرف الناقص' })
    await expect(letters.locator('img[src^="/books/lakaart/pictures/"]')).toBeVisible()
    for (let i = 0; i < 12; i++) {
      const next = letters.getByRole('button', { name: 'التالي' })
      // a blank may need a letter the first pass already went by: pass again
      for (let pass = 0; pass < 3; pass++) for (const b of await letters.locator('div[dir="ltr"].grid button').all()) { if (await next.isVisible()) break; await b.click() }
      await next.click()
    }
    await expect(letters.getByText(/ \/ 12/)).toBeVisible()
    await letters.getByRole('button', { name: 'إنهاء' }).click()

    // sentence building: the Arabic is the prompt and the words come in any order
    await page.getByRole('button', { name: /Lesson 8/ }).first().click()
    await page.getByRole('button', { name: /رتّب الجملة/ }).click()
    const build = page.getByRole('dialog', { name: 'رتّب الجملة' })
    await fits(page)
    for (let i = 0; i < 8; i++) {
      const bank = build.locator('div[dir="ltr"].justify-center').last().locator('button')
      for (let k = 0, n = await bank.count(); k < n; k++) await bank.nth(k).click()
      await build.getByRole('button', { name: 'تحقق' }).click()
      await build.getByRole('button', { name: 'التالي' }).click()
    }
    await expect(build.getByText(/ \/ 8/)).toBeVisible()
    expect(errors).toEqual([])
  })

  test('games: a missed word is kept for revision, then learnt', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await seenBooksNews(page)
    await page.goto(`${STUDENT}#games`)
    await expect(page.getByRole('button', { name: 'ابدأ المراجعة' })).toBeDisabled({ timeout: 90_000 })

    // cards: miss the first word, know the other eleven
    await page.getByRole('button', { name: /Food and drink/ }).click()
    await page.getByRole('button', { name: /بطاقات الكلمات/ }).click()
    const game = page.getByRole('dialog', { name: 'بطاقات الكلمات' })
    await fits(page)
    for (let i = 0; i < 12; i++) {
      await game.getByRole('button', { name: 'أظهر المعنى' }).click()
      await game.getByRole('button', { name: i === 0 ? 'أراجعها لاحقا' : 'أعرفها' }).click()
    }
    await expect(game.getByText('11 / 12')).toBeVisible()
    await game.getByRole('button', { name: 'إنهاء' }).click()
    await expect(page.getByText('1 كلمة تنتظر المراجعة · تعرف 11 كلمة')).toBeVisible()

    // the word box survives a refresh, and Back closes an open game
    await page.reload()
    await page.getByRole('button', { name: 'ابدأ المراجعة' }).click({ timeout: 90_000 })
    await expect(page.getByRole('dialog', { name: 'اختر المعنى' })).toBeVisible()
    await page.goBack()
    await expect(page.getByRole('dialog', { name: 'اختر المعنى' })).toHaveCount(0)
    await expect(page).toHaveURL(/#games$/)

    // pairs: six words, each with its meaning
    await page.getByRole('button', { name: /At home/ }).click()
    await page.getByRole('button', { name: /طابق الأزواج/ }).click()
    await expect(page.getByRole('dialog', { name: 'طابق الأزواج' }).locator('button[aria-pressed]')).toHaveCount(12)
    await fits(page)
    expect(errors).toEqual([])
  })

  test('lesson exercise: one question at a time, and the missed one comes back', async ({ page }) => {
    const errors = collectErrors(page)
    const quiz = { questions: [
      { q: 'أكمل الجملة: I ___ fine.', choices: ['am', 'is'], answer: 0, explain: 'مع I نستعمل am.' },
      { q: 'أكمل الجملة: He ___ 20.', choices: ['are', 'is'], answer: 1, explain: 'مع he نستعمل is.' },
    ] }
    const calls = await mockSupabase(page, { role: null, rpc: { student_lesson_quiz: { quiz }, student_submit_quiz: true } })
    await seenBooksNews(page)
    await page.goto(STUDENT)
    await page.getByRole('button', { name: /الاختبار القصير/ }).click({ timeout: 90_000 })
    const ex = page.getByRole('dialog', { name: 'تمرين الدرس' })
    await expect(ex.getByText('أكمل الجملة')).toBeVisible()
    await ex.getByRole('button', { name: 'is', exact: true }).click()            // wrong
    await expect(ex.getByRole('status')).toContainText('مع I نستعمل am.')
    await ex.getByRole('button', { name: 'السؤال التالي' }).click()
    await ex.getByRole('button', { name: 'is', exact: true }).click()            // right
    await ex.getByRole('button', { name: 'النتيجة' }).click()
    await expect(ex.getByText('1 / 2')).toBeVisible()
    await fits(page)
    await ex.getByRole('button', { name: 'أعد ما أخطأت فيه' }).click()
    await ex.getByRole('button', { name: 'am', exact: true }).click()
    await ex.getByRole('button', { name: 'النتيجة' }).click()
    await expect(ex.getByText('أحسنت، أنهيت الدرس')).toBeVisible()
    const scores = calls.filter(c => c.path.endsWith('student_submit_quiz')).map(c => (c.body as { p_score: number }).p_score)
    expect(scores).toEqual([1, 2])
    expect(errors).toEqual([])
  })

  test('without the switch the demo is the current student space', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await page.goto('/student-space?_student=1&demo=1')
    await expect(page.getByText('ألعاب المفردات')).toBeVisible({ timeout: 90_000 })
    await expect(page.locator('nav[aria-label^="القائمة"]')).toHaveCount(0)
    expect(errors).toEqual([])
    await fits(page)
  })

  for (const chosen of [true, false]) {
    test(`a signed-in student ${chosen ? 'chosen for' : 'not chosen for'} the new space opens the right one`, async ({ page }) => {
      const errors = collectErrors(page)
      const calls = await mockSupabase(page, {
        role: null,
        rpc: {
          student_new_space: chosen,
          student_login: { ok: true },
          student_device_valid: true,
          student_space: { found: true, student: { id: 's1', full_name: 'طالب مختار', is_active: true, verification_token: 'ING-E2E' }, courses: [] },
        },
      })
      await seenBooksNews(page)
      await page.goto('/student-space?_student=1&token=ING-E2E')
      const menu = page.locator('nav[aria-label^="القائمة"]:visible')
      if (chosen) await expect(menu).toBeVisible({ timeout: 90_000 })
      else {
        await expect(page.getByText('طالب مختار').first()).toBeAttached({ timeout: 90_000 })
        await expect(menu).toHaveCount(0)
      }
      expect(calls.find(x => x.path.endsWith('/rpc/student_new_space'))?.body).toMatchObject({ p_token: 'ING-E2E' })
      expect(errors).toEqual([])
    })
  }

  const TAB_MARKER: Record<string, string> = {
    courses: 'مساراتي', profile: 'الحضور', path: 'مسار الدورة', tasks: 'تمارين المنهج',
    rewards: 'رصيدك من الكوينات', files: 'ملفاتي', progress: 'تقدّمي', bac: 'حقيبة الباك',
    videos: 'Unit 1', games: 'راجع كلماتك', books: 'الكتب الثلاثة',
  }
  for (const [tab, marker] of Object.entries(TAB_MARKER)) {
    test(`#${tab} renders`, async ({ page }) => {
      const errors = collectErrors(page)
      await mockSupabase(page, { role: null })
      await page.goto(`${STUDENT}#${tab}`)
      await expect(page.getByText(marker).first()).toBeVisible({ timeout: 90_000 })
      expect(errors).toEqual([])
      await fits(page)
    })
  }

  test('bac pack: exercises are done in place, checked, and remembered on the device', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await page.goto(`${STUDENT}#bac`)
    await page.getByRole('button', { name: /Vocab 01/ }).click({ timeout: 90_000 })
    await expect(page).toHaveURL(/#bac\/vocab-01$/)

    // word bank: the first blank is active; each word goes to the next empty blank.
    // Checking waits until every blank is filled; the last two are swapped (wrong).
    const ex = page.locator('section', { hasText: 'Complete with a word from the list.' })
    const words = ['compulsory', 'scholarship', 'overcrowded', 'dropout', 'curriculum']
    for (const w of words) await ex.getByRole('button', { name: w, exact: true }).click()
    await expect(ex.getByRole('button', { name: /أجب عن كل الأسئلة \(5\/6\)/ })).toBeDisabled()
    await ex.getByRole('button', { name: 'skills', exact: true }).click()
    await ex.getByRole('button', { name: 'تحقّق من أجوبتي' }).click()
    await expect(ex.getByText('4/6', { exact: true })).toBeVisible()
    await fits(page)

    // a refresh keeps the unit open and the result
    await page.reload()
    await expect(page.locator('section', { hasText: 'Complete with a word from the list.' }).getByText('4/6', { exact: true })).toBeVisible({ timeout: 90_000 })

    // mock exam: answer True/False and tap the sentence that proves it (only the first is right)
    await page.goto(`${STUDENT}#bac/mock-exam-1`)
    const tf = page.locator('section', { hasText: 'A. True or false? Justify.' })
    for (let i = 0; i < 4; i++) {
      await tf.getByRole('button', { name: 'False', exact: true }).nth(i).click({ timeout: 90_000 })
      await tf.getByRole('button', { name: /برّر/ }).first().click()
      await tf.getByRole('button', { name: /fifteen kilometres away/ }).click()
    }
    await tf.getByRole('button', { name: 'تحقّق من أجوبتي' }).click()
    await expect(tf.getByText('1/4', { exact: true })).toBeVisible()

    // tap the word in its paragraph (the third is wrong)
    const find = page.locator('section', { hasText: 'C. Find words in the text.' })
    const pickIn = (i: number, w: string) => find.locator('li').nth(i).getByRole('button', { name: w, exact: true }).first().click()
    await pickIn(0, 'afraid'); await pickIn(1, 'attend'); await pickIn(2, 'Experts'); await pickIn(3, 'challenges')
    await find.getByRole('button', { name: 'تحقّق من أجوبتي' }).click()
    await expect(find.getByText('3/4', { exact: true })).toBeVisible()
    await expect(page.getByText('الوقت المنقضي')).toBeVisible()
    await fits(page)
    expect(errors).toEqual([])
  })
})

test.describe('public pages', () => {
  for (const path of ['/', '/challenge', '/pricing', '/courses', '/classes', '/business', '/level-test', '/faq',
                      '/pricing/pack-intensif', '/pricing/class-8', '/courses/a0-a1', '/courses/a2-b1', '/teacher-showcase/demo',
                      '/audio', '/audio/L13', '/audio/L13-8', '/audio/B-06', '/audio/book/13', '/audio/workbook/13', '/audio/vocab/13', '/audio/level2/book/13', '/audio/level2/vocab/13']) {
    test(path, async ({ page }) => {
      const errors = collectErrors(page)
      await mockSupabase(page, { role: null })
      const res = await page.goto(path)
      expect(res?.status(), 'HTTP status').toBeLessThan(400)
      await expect(page.locator('body')).not.toBeEmpty()
      await page.waitForLoadState('networkidle')
      expect(errors).toEqual([])
      await fits(page)
    })
  }

  test('course preview: lesson, its exercise, and the sign-up from the fifth lesson', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: null })
    await page.goto('/courses/a0-a1/watch')
    await expect(page).toHaveURL(/\/courses\/a0-a1#free-lessons/)
    const preview = page.locator('#free-lessons')
    await preview.getByRole('button', { name: /^إلى التمرين/ }).click()
    await preview.getByRole('button', { name: 'Good night.' }).click()
    await expect(preview.getByRole('status')).toContainText('Good morning.')
    await preview.getByRole('button', { name: /السؤال التالي/ }).click()
    await expect(preview.getByText('2 / 6')).toBeVisible()
    await preview.getByRole('button', { name: 'تكوين الأسئلة - WH-Questions' }).click()
    await expect(preview.getByRole('button', { name: 'سجّل في الدورة' })).toBeVisible()
    await fits(page)
    expect(errors).toEqual([])
  })

  test('home: the books section shows each level, its three books and the inside pages', async ({ page }) => {
    await mockSupabase(page, { role: null })
    await page.goto('/')
    const books = page.locator('#books')
    await books.scrollIntoViewIfNeeded()
    for (const [tab, name] of [['PIIRMI', 'PIIRMI ENGLISH'], ['VIIZA', 'VIIZA ENGLISH'], ['LA KAART', 'LA KAART ENGLISH']]) {
      await books.getByRole('tab', { name: new RegExp(tab) }).click()
      await expect(books.locator('h3')).toHaveText(name)
      await expect(books.locator('button[aria-label*="—"] img')).toHaveCount(3)
    }
    // the inside pages are the captures in public/books, and open full screen right here
    await expect(books.getByRole('button', { name: 'افتح الصفحة 1' }).locator('img')).toHaveAttribute('src', /books%2Flakaart%2F01\.jpg/)
    await fits(page)
    await books.getByRole('button', { name: 'افتح الصفحة 2' }).click()
    const viewer = page.getByRole('dialog')
    await expect(viewer).toContainText('2 / 6')
    await expect(viewer.getByRole('img', { name: 'الصفحة 2' })).toHaveAttribute('src', /books%2Flakaart%2F02\.jpg/)
    await viewer.getByRole('button', { name: 'الصفحة التالية' }).click()
    await expect(viewer).toContainText('3 / 6')
    await expect(viewer.getByRole('link', { name: /اطلب الكتب عبر واتساب/ })).toHaveAttribute('href', /wa\.me\/212707902091/)
    await page.keyboard.press('Escape')
    await expect(viewer).toHaveCount(0)
    // the old preview page is gone: its links land on this section
    await page.goto('/books')
    await expect(page).toHaveURL(/\/#books$/)
  })
})

test.describe('notifications (062)', () => {
  test('a teacher sees the bell and writes to one of their students', async ({ page }) => {
    const calls = await mockSupabase(page, {
      role: 'teacher',
      rpc: { teacher_my_students: [{ id: STUDENTS[0].id, full_name: STUDENTS[0].full_name }], teacher_my_classes: [] },
    })
    await page.goto('/teacher/notifications')
    await expect(page.getByRole('button', { name: 'الإشعارات (2 جديد)' })).toBeVisible({ timeout: 90_000 })
    await page.getByRole('tab', { name: 'إرسال لطلابي' }).click()
    await page.getByRole('button', { name: STUDENTS[0].full_name }).click()
    await page.getByLabel('العنوان').fill('واجب الغد')
    await page.getByRole('button', { name: 'إرسال', exact: true }).click()
    await expect.poll(() => calls.find(c => c.path.endsWith('/rpc/teacher_send_notification'))?.body)
      .toMatchObject({ p_title: 'واجب الغد', p_students: [STUDENTS[0].id] })
    await fits(page)
  })

  test('a student writes to their teacher from the bell', async ({ page }) => {
    const calls = await mockSupabase(page, { role: null })
    await seenBooksNews(page)
    await page.goto(STUDENT)
    await expect(page.getByText('دوراتي').first()).toBeVisible({ timeout: 90_000 })
    await page.getByRole('button', { name: 'الإشعارات' }).click()
    await page.getByRole('button', { name: /راسل أستاذك/ }).click()
    const dlg = page.getByRole('dialog', { name: 'رسالة' })
    await expect(dlg.getByRole('combobox', { name: 'إلى' })).toHaveValue(IDS.teacher)
    await dlg.getByLabel('رسالتك').fill('متى الحصة القادمة؟')
    await dlg.getByRole('button', { name: 'إرسال' }).click()
    await expect.poll(() => calls.find(c => c.path.endsWith('/rpc/student_send_notification'))?.body)
      .toMatchObject({ p_body: 'متى الحصة القادمة؟', p_teacher: IDS.teacher })
    await expect(dlg.getByText('أُرسلت رسالتك ✓')).toBeVisible()
  })
})

test.describe('monthly report', () => {
  test('a teacher opens the month and downloads it as a PDF in one click', async ({ page }) => {
    await mockSupabase(page, { role: 'teacher' })
    await page.goto('/teacher/monthly?demo=1')
    await expect(page.getByText('التقرير الشهري للأستاذ')).toBeVisible({ timeout: 90_000 })
    await expect(page.getByText('نقاط القوة')).toBeVisible()
    await expect(page.getByText('الأجر الصافي')).toBeVisible()
    await reportFits(page)
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 60_000 }),
      page.getByRole('button', { name: /تحميل PDF/ }).click(),
    ])
    expect(download.suggestedFilename()).toMatch(/\.pdf$/)
    await expect(page.getByRole('button', { name: /تحميل PDF/ })).toBeEnabled()
    await reportFits(page)   // back to the screen layout after the PDF
  })
})

/** The report document fits the screen: no sideways scroll, inside the page or inside its frame. */
export async function reportFits(page: Page) {
  await fits(page)
  const frame = page.locator('[data-report-frame]')
  await expect(frame).toBeVisible()
  const { sw, cw } = await frame.evaluate(el => ({ sw: el.scrollWidth, cw: el.clientWidth }))
  expect(sw, 'report wider than its frame').toBeLessThanOrEqual(cw + 1)
}
/* VIIZA interactive (/viiza): the travel guide as an app. Without a sign-in
 * only the free sample (stop 1) opens; its sections, exercises, stamp and
 * games work on the device. */
test.describe('VIIZA interactive', () => {
  test('the journey: 34 stops on the board, the sample open, the rest locked', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza')
    await expect(page.getByText('Departures')).toBeVisible({ timeout: 60_000 })
    await expect(page.locator('a[href^="/viiza/"]').filter({ hasText: 'Passport, visa & forms' }).first()).toBeVisible()
    await expect(page.getByText('LOCKED')).toHaveCount(33 + 6)   // 33 stops and the 6 part checks
    await fits(page)
    expect(errors).toEqual([])
  })

  test('a locked stop sends you back to sign in', async ({ page }) => {
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza/2')
    await expect(page).toHaveURL(/\/viiza\?locked=2/)
    await expect(page.getByText('المحطة 2 مقفلة')).toBeVisible({ timeout: 60_000 })
  })

  test('a wrong code is refused with a message', async ({ page }) => {
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza')
    await page.getByPlaceholder('ING-XXXXXXXX').fill('ING-NOPE0000')
    await page.getByRole('button', { name: /Open/ }).click()
    await expect(page.locator('#signin').getByText(/الرمز غير صحيح|حدث خطأ/)).toBeVisible({ timeout: 30_000 })
  })

  test('the sample stop: sections, a self-checking exercise, the stamp and a game', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza/1')
    await expect(page.getByText('SECTION 1 OF 6')).toBeVisible({ timeout: 60_000 })
    await fits(page)

    await page.locator('[data-sec="words"]').click()
    await expect(page.getByText('ACTION WORDS', { exact: false }).first()).toBeVisible()
    await page.locator('[data-sec="exchanges"]').click()
    await expect(page.getByText('Sure. Is a black pen OK?')).toBeVisible()
    await page.getByRole('button', { name: /Practice mode/ }).click()
    await expect(page.getByText('Sure. Is a black pen OK?')).toHaveCount(0)

    await page.locator('[data-sec="talk"]').click()
    await page.getByRole('button', { name: 'True' }).first().click()
    await expect(page.getByText('✓ Correct')).toBeVisible()

    await page.locator('[data-sec="practice"]').click()
    const gaps = page.locator('input[type="text"], input:not([type])').filter({ hasNot: page.locator('[placeholder]') })
    for (const [k, a] of ['valid', 'appointment', 'upload', 'fee', 'approved'].entries()) await gaps.nth(k).fill(a)
    await page.getByRole('button', { name: 'Check' }).nth(1).click()
    await expect(page.getByText(/Perfect! 5 \/ 5/)).toBeVisible()
    await page.getByRole('button', { name: 'Stamp my passport' }).click()
    await expect(page.getByText('Stamped! Stop 1 is in your passport.')).toBeVisible()

    await page.locator('[data-sec="games"]').click()
    await page.getByRole('button', { name: 'Start boarding' }).click()
    await expect(page.getByText('YOU REPLY')).toBeVisible()

    await page.goto('/viiza')
    await expect(page.getByText('DONE').first()).toBeVisible({ timeout: 60_000 })
    expect(errors).toEqual([])
  })
})

test.describe('VIIZA interactive · book view', () => {
  test('the printed pages, one per screen, turned with the keyboard, a sentence heard on tap', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza/1')
    await page.getByRole('button', { name: /Book/ }).first().click()
    await expect(page.getByText('Page 1 of 6')).toBeVisible({ timeout: 60_000 })
    const sheet = page.locator('.vz-bookpage .print-sheet')
    await expect(sheet).toBeVisible()
    // the whole page is on the screen
    const box = (await page.locator('.vz-bookpage').boundingBox())!
    const vp = page.viewportSize()!
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(vp.width + 1)
    expect(box.y + box.height).toBeLessThanOrEqual(vp.height + 1)
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await expect(page.getByText('Page 3 of 6')).toBeVisible()
    await page.locator('.vz-bookpage').getByText('Sure. Is a black pen OK?').click()
    await page.getByRole('button', { name: /App view/ }).or(page.getByTitle('Back to the app view')).first().click()
    await expect(page.getByText('SECTION 3 OF 6')).toBeVisible()
    expect(errors).toEqual([])
  })
})

test.describe('VIIZA interactive · full screen', () => {
  test('the app goes full screen and stays there across sections and games', async ({ page }) => {
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza/1')
    await page.getByTitle('Full screen', { exact: true }).click()
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement), { timeout: 10_000 }).toBe(true)
    await page.locator('[data-sec="games"]').click()
    await page.getByRole('button', { name: 'Start boarding' }).click()
    await expect(page.getByText('YOU REPLY')).toBeVisible()
    expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(true)
    await page.getByTitle('Exit full screen').click()
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false)
  })
})

test.describe('VIIZA interactive · signed in', () => {
  // viiza_session=e2e counts as a signed-in student on the test server (VIIZA_E2E_ACCESS).
  test.beforeEach(async ({ page, baseURL }) => {
    await page.context().addCookies([{ name: 'viiza_session', value: 'e2e', url: baseURL! }])
  })

  test('every stop opens, and a part check is taken to the end and remembered', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/viiza')
    await expect(page.getByText('Part 1 check · 10 questions')).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED')).toHaveCount(0)
    await page.goto('/viiza/20')
    await expect(page.getByText('SECTION 1 OF 6')).toBeVisible({ timeout: 60_000 })

    await page.goto('/viiza/check/1')
    await expect(page.getByText('QUESTION 1 OF 10')).toBeVisible({ timeout: 60_000 })
    for (let q = 0; q < 10; q++) {
      await page.locator('main button.rounded-2xl').first().click()
      await page.getByRole('button', { name: /Next question|See my score/ }).click()
    }
    await expect(page.getByText(/\d+ \/ 10/).first()).toBeVisible()
    await page.goto('/viiza')
    await expect(page.getByText(/BEST \d+\/10/).first()).toBeVisible({ timeout: 60_000 })
    expect(errors).toEqual([])
  })
})

/* PIIRMI interactive (/piirmi): the everyday book as an app, same sign-in,
 * its own access date. */
test.describe('PIIRMI interactive', () => {
  test('home: 19 units, the sample open, the rest locked, fits a phone', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/piirmi')
    await expect(page.getByText('Morning Routine').first()).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED', { exact: true })).toHaveCount(18)
    await fits(page)
    expect(errors).toEqual([])
  })

  test('a locked unit sends you back to sign in', async ({ page }) => {
    await mockSupabase(page, { role: 'student' })
    await page.goto('/piirmi/5')
    await expect(page).toHaveURL(/\/piirmi\?locked=5/)
  })

  test('the sample unit: expressions practice, reading check, sticker, game and book view', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/piirmi/1')
    await expect(page.getByText('SECTION 1 OF 6')).toBeVisible({ timeout: 60_000 })
    await fits(page)
    await page.locator('[data-sec="expressions"]').click()
    await expect(page.getByText('I usually wake up at seven.').first()).toBeVisible()
    await page.getByRole('button', { name: /Practice mode/ }).click()
    await expect(page.getByText('I usually wake up at seven.')).toHaveCount(0)
    await page.locator('[data-sec="reading"]').click()
    await page.getByPlaceholder('Your answer…').first().fill('They turn it off and get out of bed.')
    await page.getByRole('button', { name: 'Check my answers' }).click()
    await expect(page.getByText('✓ Good!').first()).toBeVisible()
    await page.locator('[data-sec="practice"]').click()
    await page.getByRole('button', { name: 'Add my sticker' }).click()
    await expect(page.getByText('Sticker added! Unit 1 is in your album.')).toBeVisible()
    await page.locator('[data-sec="games"]').click()
    await page.getByRole('button', { name: 'Start boarding' }).click()
    await expect(page.getByText('YOU ANSWER')).toBeVisible()
    await page.getByRole('button', { name: /Book/ }).first().click()
    await expect(page.getByText(/Page 1 of \d+/)).toBeVisible()
    await expect(page.locator('.vz-bookpage .print-sheet')).toBeVisible()
    await page.goto('/piirmi')
    await expect(page.getByText('DONE').first()).toBeVisible({ timeout: 60_000 })
    expect(errors).toEqual([])
  })
})

test.describe('PIIRMI interactive · signed in', () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.context().addCookies([{ name: 'viiza_session', value: 'e2e', url: baseURL! }])
  })

  test('every unit opens, and a review check is taken to the end', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/piirmi')
    await expect(page.getByText('Review 1 check')).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED', { exact: true })).toHaveCount(0)
    await page.goto('/piirmi/19')
    await expect(page.getByText('SECTION 1 OF 6')).toBeVisible({ timeout: 60_000 })
    await page.goto('/piirmi/check/1')
    await expect(page.getByText('QUESTION 1 OF 10')).toBeVisible({ timeout: 60_000 })
    for (let q = 0; q < 10; q++) {
      await page.locator('main button.rounded-2xl').first().click()
      await page.getByRole('button', { name: /Next question|See my score/ }).click()
    }
    await expect(page.getByText(/\d+ \/ 10/).first()).toBeVisible()
    expect(errors).toEqual([])
  })
})

/* LA KAART interactive (/lakart): the Level 1 book as an app, same sign-in,
 * its own access date. */
test.describe('LA KAART interactive', () => {
  test('home: Starter and 25 lessons, lesson 1 open, the rest locked, fits a phone', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/lakart')
    await expect(page.getByText('Greetings').first()).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED', { exact: true })).toHaveCount(32)
    await fits(page)
    expect(errors).toEqual([])
  })

  test('a locked lesson sends you back to sign in', async ({ page }) => {
    await mockSupabase(page, { role: 'student' })
    await page.goto('/lakart/5')
    await expect(page).toHaveURL(/\/lakart\?locked=5/)
  })

  test('the sample lesson: words, conversation, an exercise, sticker and book view', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/lakart/1')
    await expect(page.getByText('LESSON 1 · 1 OF')).toBeVisible({ timeout: 60_000 })
    await fits(page)
    // the tabs follow the book's sections (b0, b1, …); lesson 1's second is its conversation, Hello & Goodbye
    await page.locator('[data-sec="b1"]').click()
    await expect(page.getByRole('button', { name: 'Play' }).first()).toBeVisible()
    await fits(page)
    await page.locator('[data-sec="practice"]').click()
    await page.getByPlaceholder('Write your answer').first().fill('x')
    await page.getByRole('button', { name: 'Check' }).first().click()
    await expect(page.getByText(/COMPARE WITH THE MODEL ANSWER/).first()).toBeVisible()
    await fits(page)
    await page.getByRole('button', { name: /Stick the sticker/ }).click()
    await expect(page.getByText('Sticker in your album!')).toBeVisible()
    await page.getByRole('button', { name: /Book/ }).first().click()
    await expect(page.getByText(/Page 1 of \d+/)).toBeVisible()
    await expect(page.locator('.vz-bookpage .print-sheet')).toBeVisible()
    await page.goto('/lakart')
    await expect(page.getByText('DONE').first()).toBeVisible({ timeout: 60_000 })
    expect(errors).toEqual([])
  })
})

test.describe('LA KAART interactive · signed in', () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.context().addCookies([{ name: 'viiza_session', value: 'e2e', url: baseURL! }])
  })

  test('lessons and the Starter open, and a review check is taken to the end', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/lakart')
    await expect(page.getByText('Review 1 check')).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED', { exact: true })).toHaveCount(0)
    for (const slug of ['s1', '4', '25']) {
      await page.goto(`/lakart/${slug}`)
      await expect(page.locator('[data-sec="practice"]')).toBeVisible({ timeout: 60_000 })
      await fits(page)
    }
    await page.goto('/lakart/check/1')
    await expect(page.getByText('QUESTION 1 OF 10')).toBeVisible({ timeout: 60_000 })
    for (let q = 0; q < 10; q++) {
      await page.locator('main button.rounded-2xl').first().click()
      await page.getByRole('button', { name: /Next question|See my score/ }).click()
    }
    await expect(page.getByText(/\d+ \/ 10/).first()).toBeVisible()
    expect(errors).toEqual([])
  })
})


/* MOSSAFIR interactive (/mossafir): the conversation book as an app, same
 * sign-in, its own access date. */
test.describe('MOSSAFIR interactive', () => {
  test('home: 24 units, unit 1 open, the rest locked, fits a phone', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/mossafir')
    await expect(page.getByText('Nice to meet you, again').first()).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED', { exact: true })).toHaveCount(23)
    await fits(page)
    expect(errors).toEqual([])
  })

  test('a locked unit sends you back to sign in', async ({ page }) => {
    await mockSupabase(page, { role: 'student' })
    await page.goto('/mossafir/5')
    await expect(page).toHaveURL(/\/mossafir\?locked=5/)
  })

  test('the sample unit: every tab, then book view', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/mossafir/1')
    await expect(page.getByText('UNIT 1 · 1 OF 8')).toBeVisible({ timeout: 60_000 })
    for (const sec of ['start', 'voices', 'words', 'say', 'talk', 'debate', 'games', 'speak']) {
      await page.locator(`[data-sec="${sec}"]`).click()
      await fits(page)
    }
    await page.getByRole('button', { name: /Finish the unit/ }).click()
    await expect(page.getByText('Unit finished')).toBeVisible()
    await page.getByRole('button', { name: /Book/ }).first().click()
    await expect(page.getByText(/Page 1 of 10/)).toBeVisible()
    await expect(page.locator('.vz-bookpage .print-sheet')).toBeVisible()
    expect(errors).toEqual([])
  })
})

test.describe('MOSSAFIR interactive · signed in', () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.context().addCookies([{ name: 'viiza_session', value: 'e2e', url: baseURL! }])
  })

  test('units open with their pictures and review talk, and a check is taken to the end', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page, { role: 'student' })
    await page.goto('/mossafir')
    await expect(page.getByText('Review 1 check')).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText('LOCKED', { exact: true })).toHaveCount(0)
    for (const n of [5, 4, 24]) {
      await page.goto(`/mossafir/${n}#talk`)
      await expect(page.getByRole('button', { name: 'Play' })).toBeVisible({ timeout: 60_000 })
      await fits(page)
    }
    await page.getByRole('button', { name: 'Review 6' }).click()
    await expect(page.getByText('Find it in the conversation')).toBeVisible()
    await page.goto('/mossafir/check/1')
    await expect(page.getByText('QUESTION 1 OF 10')).toBeVisible({ timeout: 60_000 })
    for (let q = 0; q < 10; q++) {
      await page.locator('main button.rounded-2xl').first().click()
      await page.getByRole('button', { name: /Next question|See my score/ }).click()
    }
    await expect(page.getByText(/\d+ \/ 10/).first()).toBeVisible()
    expect(errors).toEqual([])
  })
})

/* English Shortcut: /challenge is the sales page; /shortcut/1 is free for anyone; the dashboard and days 2–30 need a
   buyer's session cookie (a signed phone number, shortcut-access.ts; in this suite the secret is the fake service key),
   and days open one after another. Old /challenge/<day> links land on /shortcut/<day>. */
test.describe('English Shortcut challenge', () => {
  const session = (phone: string) => {
    const exp = Math.floor(Date.now() / 1000) + 3600
    const body = `${phone}.${exp}`
    return `${body}.${createHmac('sha256', 'e2e-service-key').update('session:' + body).digest('base64url')}`
  }

  test('a guest: the sales page, the free day 1, and days 2–30 locked', async ({ page }) => {
    const errors = collectErrors(page)
    await mockSupabase(page)
    await page.goto('/challenge')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('لتبدأ تتكلّم الإنجليزية')
    await page.getByRole('link', { name: /ابدأ اليوم الأول مجانًا/ }).first().click()
    await expect(page).toHaveURL(/\/shortcut\/1/)
    await expect(page.getByRole('heading', { name: 'تعلّم الكلمات' })).toBeVisible()
    await page.goto('/shortcut/5')
    await expect(page.getByRole('heading', { name: 'تحدّي الـ 30 يومًا للتحدّث' })).toBeVisible()
    await page.goto('/challenge/5')
    await expect(page).toHaveURL(/\/shortcut\/5/)
    // a day's PDF sheet is locked like the day itself
    expect((await page.request.get('/api/shortcut/sheet?day=2')).status()).toBe(401)
    expect((await page.request.get('/api/shortcut/sheet?day=99')).status()).toBe(400)
    expect(errors).toEqual([])
  })

  test('a buyer: the speech video can be sent to the teacher, and the button then says it was sent', async ({ page, baseURL }) => {
    test.slow()
    await page.context().addCookies([{ name: 'shortcut_session', value: session('612345678'), url: baseURL! }])
    await mockSupabase(page)
    const calls: string[] = []
    await page.route('**/api/shortcut/video', async route => {
      const m = route.request().method()
      calls.push(m)
      if (m === 'POST') return route.fulfill({ json: { ok: true, id: 'v1', path: 'b/day-01-speech-1.webm', token: 't' } })
      return route.fulfill({ json: { ok: true } })
    })
    await page.goto('/shortcut')
    await page.evaluate(async () => {
      const day = { heard: [0, 1, 2, 3, 4], said: {}, words: [0, 1, 2, 3, 4, 5, 6, 7], games: { hear: 100, order: 100, missing: 100 }, vtest: 100, talkListens: 2, cloze: 100, speechListens: 1, talk: { secs: 40, words: 30, at: Date.now() }, speech: { secs: 28, words: 20, at: Date.now() } }
      localStorage.setItem('shortcut.v1', JSON.stringify({ days: { 1: day }, log: [], startedAt: Date.now() }))
      await new Promise<void>((res, rej) => {
        const r = indexedDB.open('shortcut-media', 1)
        r.onupgradeneeded = () => r.result.createObjectStore('v')
        r.onsuccess = () => { const t = r.result.transaction('v', 'readwrite'); t.objectStore('v').put(new Blob(['x'.repeat(2000)], { type: 'video/webm' }), 'd1-speech'); t.oncomplete = () => res() }
        r.onerror = () => rej(r.error)
      })
    })
    await page.goto('/shortcut/1?step=speechRec')
    await page.getByRole('button', { name: 'أرسل الفيديو لأستاذك ليصحّحه' }).click()
    await expect(page.getByText('أُرسل إلى أستاذك')).toBeVisible()
    expect(calls).toEqual(['POST', 'PATCH'])
  })

  test('a buyer: the teacher\'s correction shows as a banner and a bell, and opening it marks it read', async ({ page, baseURL }) => {
    test.slow()
    await page.context().addCookies([{ name: 'shortcut_session', value: session('612345678'), url: baseURL! }])
    await mockSupabase(page)
    let marked: unknown = null
    await page.route('**/api/shortcut/inbox', async route => {
      if (route.request().method() === 'POST') { marked = route.request().postDataJSON(); return route.fulfill({ json: { ok: true } }) }
      return route.fulfill({ json: { ok: true, unseen: 2, items: [{ id: 'v1', day: 4, kind: 'speech', at: '2026-12-10T09:00:00Z', correction: 'قل I am من Rabat، لا I from Rabat.', corrected_at: '2026-12-11T09:00:00Z', seen_at: null }, { id: 'w1', day: 4, kind: 'write', at: '2026-12-10T10:00:00Z', correction: 'اكتب goodbye بحرف d.', corrected_at: '2026-12-11T10:00:00Z', seen_at: null }] } })
    })
    await page.goto('/shortcut')
    const banner = page.getByRole('button', { name: /وصلتك ملاحظات من أستاذك على فيديو الخطاب اليوم 4/ })
    await expect(banner).toBeVisible()
    await banner.click()
    await expect(page.getByText('قل I am من Rabat، لا I from Rabat.')).toBeVisible()
    await expect(page.getByText('اكتب goodbye بحرف d.')).toBeVisible()
    await expect(page.getByText('اليوم 4 · كتابتك بخط اليد')).toBeVisible()
    await page.getByRole('button', { name: 'إغلاق' }).click()
    await expect.poll(() => marked).toEqual({ all: true })
  })

  test('a buyer: the dashboard opens, and a day waits for the one before it', async ({ page, baseURL }) => {
    test.slow()
    await page.context().addCookies([{ name: 'shortcut_session', value: session('612345678'), url: baseURL! }])
    const errors = collectErrors(page)
    await mockSupabase(page)
    await page.goto('/shortcut')
    await expect(page.getByRole('link', { name: 'ابدأ اليوم 1' })).toBeVisible()
    await page.goto('/shortcut/3')
    await expect(page.getByText('أنهِ اليوم 2 أولًا لتفتح هذا اليوم')).toBeVisible()
    for (const day of [1, 15, 30]) {
      await page.goto(`/shortcut/${day}`)
      await expect(page.getByText(`DAY ${day} / 30`)).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
    }
    expect(errors).toEqual([])
  })
})
