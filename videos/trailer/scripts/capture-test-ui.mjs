/**
 * Plays through the real /level-test on a phone-sized viewport and screenshots
 * the states the Reel needs: intro, a question (blank → picked → correct),
 * progress across levels, the level-up screens, and the result. Answers come
 * from the site's own bank (src/data/placement-test.ts), so the run clears
 * A0 → A1 → A2 and stops there for an A2 placement.
 *
 *   (dev server running)  node scripts/capture-test-ui.mjs http://localhost:3311 public/ui
 */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [base = 'http://localhost:3311', outDir = 'public/ui'] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const repo = path.resolve(process.cwd(), '..', '..');
const { QUESTIONS } = await import(pathToFileURL(path.join(repo, 'src/data/placement-test.ts')).href);

const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'ar-MA' });
// Headless Chrome never finishes speechSynthesis, which leaves the listen
// button disabled; a stand-in that "speaks" instantly keeps the test moving.
await ctx.addInitScript(() => {
  const fake = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    speak(u) { setTimeout(() => { u.onstart?.(); setTimeout(() => u.onend?.(), 60); }, 10); },
    cancel() {}, pause() {}, resume() {}, getVoices() { return []; },
    addEventListener() {}, removeEventListener() {},
  };
  Object.defineProperty(window, 'speechSynthesis', { get: () => fake });
});
const page = await ctx.newPage();
const shot = async (name) => { await page.waitForTimeout(450); await page.screenshot({ path: path.join(outDir, `${name}.png`) }); console.log('shot', name); };

await page.goto(`${base}/level-test`, { waitUntil: 'networkidle' });
await shot('intro');
await page.getByRole('button', { name: 'ابدأ الاختبار' }).first().click();

const optionButtons = () => page.locator('button', { has: page.locator('span[dir="ltr"]') });

async function answer(q, capture) {
  if (q.type.startsWith('listen')) await page.getByRole('button', { name: 'اضغط للاستماع', exact: true }).click();
  if (capture) await shot(`${capture}-blank`);
  switch (q.type) {
    case 'mcq': case 'reading': case 'listenMcq':
      await optionButtons().nth(q.answer).click(); break;
    case 'multi':
      for (const i of q.answers) await optionButtons().nth(i).click(); break;
    case 'gap': case 'listenGap': {
      const inputs = page.locator('input[placeholder="…"]');
      for (let i = 0; i < q.accept.length; i++) await inputs.nth(i).fill(q.accept[i][0]);
      break;
    }
    case 'listenWrite':
      await page.locator('textarea').first().fill(q.audio); break;
    case 'order': {
      const words = page.locator('div.flex.flex-wrap.gap-2.mb-3 > button');
      for (const i of q.correctOrder) await words.nth(i).click();
      break;
    }
  }
  if (capture) await shot(`${capture}-picked`);
  await page.getByRole('button', { name: 'تحقّق' }).click();
  if (capture) await shot(`${capture}-correct`);
  await page.getByRole('button', { name: /السؤال التالي|أنهيت المستوى/ }).click();
}

const LEVELS = ['A0', 'A1', 'A2'];
const captured = new Set();
for (const [li, level] of LEVELS.entries()) {
  const bank = QUESTIONS[level];
  for (let i = 0; i < bank.length; i++) {
    const q = bank[i];
    const isMcq = ['mcq', 'reading'].includes(q.type);
    // Capture one clean multiple-choice question per level, plus late-level progress.
    const capture = isMcq && !captured.has(level) ? `${level.toLowerCase()}-q${i + 1}` : null;
    if (capture) captured.add(level);
    await answer(q, capture);
    if (i === bank.length - 2) await shot(`${level.toLowerCase()}-progress`);
  }
  await shot(`levelup-${level.toLowerCase()}`);
  if (li < LEVELS.length - 1) await page.getByRole('button', { name: /أكمل إلى/ }).click();
  else await page.getByRole('button', { name: 'أتوقف هنا وأرى نتيجتي' }).click();
}

await page.getByRole('button', { name: 'تخطّي الكتابة' }).click();
await page.waitForTimeout(800);
await shot('result-0');
// The result scrolls inside the overlay; step through it.
const scroller = page.locator('div.overflow-y-auto').first();
const total = await scroller.evaluate((el) => el.scrollHeight - el.clientHeight);
for (let k = 1, y = 600; y < total + 600 && k < 8; k++, y += 600) {
  await scroller.evaluate((el, v) => el.scrollTo(0, v), y);
  await shot(`result-${k}`);
}
await browser.close();
