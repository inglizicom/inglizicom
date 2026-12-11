/** English Shortcut recordings sent to the teacher: what the upload route accepts (lib/shortcut-videos.ts). */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import jitiPkg from 'jiti'

const createJiti = jitiPkg.createJiti ?? jitiPkg
const { mimeOf, isKind } = await createJiti(import.meta.url).import('../../src/lib/shortcut-video-rules.ts')

test('Shortcut videos: a recorder type loses its codecs and must be one the bucket lists', () => {
  assert.deepEqual(mimeOf('video/webm;codecs=vp9,opus'), { type: 'video/webm', ext: 'webm' })
  assert.deepEqual(mimeOf('video/mp4'), { type: 'video/mp4', ext: 'mp4' })
  assert.deepEqual(mimeOf('audio/webm; codecs=opus'), { type: 'audio/webm', ext: 'webm' })
  for (const bad of ['image/png', 'text/html', '', undefined, 'video/x-matroska']) assert.equal(mimeOf(bad), null, String(bad))
})

test('Shortcut videos: only the conversation and the speech can be sent', () => {
  assert.ok(isKind('talk') && isKind('speech'))
  assert.ok(!isKind('selfie') && !isKind(undefined))
})
