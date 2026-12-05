import { test, expect } from '@playwright/test'
import { collectErrors, mockSupabase } from './mock'

/* English Shortcut's last step: record the day's challenge video and send it.
   Chrome's fake camera and microphone stand in for the student's. A file of its
   own because the launch flags need their own browser. */
test.use({
  permissions: ['camera', 'microphone'],
  launchOptions: { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] },
})

test('a guest records day 1 faceless, sends it, and only then finishes the day', async ({ page }) => {
  const errors = collectErrors(page)
  await mockSupabase(page)
  const sent: Record<string, unknown>[] = []
  await page.route('**/api/challenge/video', async route => {
    const request = route.request()
    sent.push({ method: request.method(), ...request.postDataJSON() })
    await route.fulfill({ json: request.method() === 'POST' ? { id: '00000000-0000-4000-8000-000000000001', path: 'day-01/a.webm', token: 't' } : { ok: true } })
  })
  // Everything before the challenge is already done on this device.
  await page.addInitScript(() => localStorage.setItem('shortcut.progress', JSON.stringify({ 1: 4 })))
  await page.goto('/challenge/1')
  await page.getByRole('button', { name: 'Continue · Video challenge' }).click()
  await expect(page.getByRole('button', { name: 'Send your video to finish the day' })).toBeDisabled()

  await page.getByLabel('الاسم الكامل').fill('Sara Test')
  await page.getByLabel('رقم واتساب').fill('0611223344')
  await page.getByRole('button', { name: 'Faceless' }).click()
  await page.waitForTimeout(2500)
  await page.getByRole('button', { name: /^Stop/ }).click()
  await page.getByRole('button', { name: 'Send my video' }).click()
  await expect(page.getByText('وصل الفيديو. أحسنت.')).toBeVisible()

  expect(sent.map(s => s.method)).toEqual(['POST', 'PUT'])
  expect(sent[0]).toMatchObject({ day: 1, mode: 'faceless', name: 'Sara Test', phone: '0611223344', shareOk: false })
  expect(sent[0].size as number).toBeGreaterThan(1000)
  await page.getByRole('button', { name: 'Finish day 1' }).click()
  await expect(page.getByRole('heading', { name: 'Day 1 done' })).toBeVisible()
  expect(errors).toEqual([])
})

test('while the academy cannot receive videos, the day can still be finished', async ({ page }) => {
  await mockSupabase(page)
  await page.route('**/api/challenge/video', route => route.fulfill({ status: 503, json: { error: 'not_open' } }))
  await page.addInitScript(() => localStorage.setItem('shortcut.progress', JSON.stringify({ 1: 4 })))
  await page.goto('/challenge/1')
  await page.getByRole('button', { name: 'Continue · Video challenge' }).click()
  await page.getByLabel('الاسم الكامل').fill('Sara Test')
  await page.getByLabel('رقم واتساب').fill('0611223344')
  await page.getByRole('button', { name: 'Faceless' }).click()
  await page.waitForTimeout(1500)
  await page.getByRole('button', { name: /^Stop/ }).click()
  await page.getByRole('button', { name: 'Send my video' }).click()
  await expect(page.getByRole('button', { name: 'Finish day 1' })).toBeEnabled()
})
