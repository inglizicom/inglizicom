/**
 * Records English Shortcut's voices with OpenAI gpt-4o-mini-tts into public/shortcut/audio (served as static
 * files, no database): every word, the five sentences of each day and the speech lines in the teacher's voice,
 * and each conversation with two speakers (A and B), each at a slow and a normal speed. Then writes
 * src/data/shortcut/audio-keys.ts, the list the app checks before playing (src/data/shortcut/audio.ts).
 *
 *   node --env-file=.env.local scripts/gen-shortcut-audio.mjs [--dry]
 *
 * Safe to run again: a file already on disk is skipped, so a change to the text only records the new lines.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import jitiFactory from 'jiti'

const ROOT = process.cwd()
const jiti = jitiFactory(ROOT + '/scripts/x.js', { alias: { '@': ROOT + '/src' } })
const { CONTENT } = jiti('../src/data/shortcut/content.ts')
const { DAYS } = jiti('../src/data/shortcut/days.ts')
const { speechOf } = jiti('../src/data/shortcut/speeches.ts')
const { audioKey, OPENAI_VOICE } = jiti('../src/data/shortcut/audio.ts')

const DRY = process.argv.includes('--dry')
const OUT = ROOT + '/public/shortcut/audio'
mkdirSync(OUT, { recursive: true })

/* Every line the app reads aloud, once per voice. Speech lines that carry the student's name are skipped. */
const lines = new Map()
const add = (voice, text) => { if (text && !text.includes('{')) lines.set(audioKey(voice, text), { voice, text: text.trim() }) }
CONTENT.forEach(c => { c.words.forEach(w => add('teacher', w.en)); c.talk.forEach(l => add(l.who, l.en)) })
DAYS.forEach(d => d.sentences.forEach(s => add('teacher', s.en)))
for (let d = 1; d <= DAYS.length; d++) speechOf(d, '{name}', '{city}').forEach(l => add('teacher', l.en))

function instructions(voice, speed) {
  const who = voice === 'teacher'
    ? 'You are a warm, friendly English teacher reading to an adult beginner who repeats after you.'
    : `You are ${voice === 'A' ? 'a friendly man' : 'a friendly woman'} in an everyday conversation. Sound natural and warm, like a real person, not a narrator.`
  const pace = speed === 'slow'
    ? 'Pace: slow and very clear, for a beginner who repeats after you; short natural pauses between words, never robotic.'
    : 'Pace: natural and relaxed, a normal conversational speed.'
  return `${who} Accent: clear General American English. ${pace} Read exactly the text, adding nothing. A single word is said once, clearly, as a word on its own. Dirhams, tagine, Casablanca, Rabat and Marrakech are said the Moroccan way.`
}

async function tts({ voice, text }, speed) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: OPENAI_VOICE[voice], input: text, instructions: instructions(voice, speed), response_format: 'mp3', ...(speed === 'slow' ? { speed: 0.8 } : {}) }),
  })
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`)
  return Buffer.from(await res.arrayBuffer())
}

async function withRetry(what, fn) {
  for (let i = 0; ; i++) {
    try { return await fn() } catch (e) {
      if (i >= 4) throw new Error(`${what}: ${e.message}`)
      await new Promise(r => setTimeout(r, 1500 * 2 ** i))
    }
  }
}

const jobs = [...lines].flatMap(([key, line]) => ['slow', 'normal'].map(speed => ({ key, line, speed, file: `${OUT}/${key}-${speed}.mp3` })))
const todo = jobs.filter(j => !existsSync(j.file))
const chars = todo.reduce((n, j) => n + j.line.text.length, 0)
console.log(`${lines.size} lines × 2 speeds = ${jobs.length} files; ${todo.length} to record (${chars} characters)`)

if (!DRY) {
  let done = 0, failed = 0
  const queue = [...todo]
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let j; (j = queue.shift());) {
      try { writeFileSync(j.file, await withRetry(j.line.text, () => tts(j.line, j.speed))); done++ }
      catch (e) { failed++; console.error('FAIL', e.message) }
      if ((done + failed) % 50 === 0) console.log(`${done + failed}/${todo.length}`)
    }
  }))
  console.log(`recorded ${done}, failed ${failed}`)
}

/* Only lines with both speeds on disk count as recorded. */
const onDisk = new Set(readdirSync(OUT))
const recorded = [...lines.keys()].filter(k => onDisk.has(`${k}-slow.mp3`) && onDisk.has(`${k}-normal.mp3`)).sort()
writeFileSync(ROOT + '/src/data/shortcut/audio-keys.ts',
  `/* Written by scripts/gen-shortcut-audio.mjs: the lines with a recording in public/shortcut/audio (see audio.ts). */\n` +
  `export const RECORDED = new Set<string>(${JSON.stringify(recorded)})\n`)
console.log(`audio-keys.ts: ${recorded.length} of ${lines.size} lines recorded`)
