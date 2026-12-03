/**
 * Synthesise a reel's voice-over, one WAV per line.
 *
 *   node --env-file=../.env.local scripts/voiceover.mjs academy-intro [--only id,id]
 *
 * Reads src/reels/<name>.script.ts (LINES, VOICE, STYLE, PROVIDER), writes
 * public/vo/<name>/<id>.wav and src/reels/<name>.vo.json with each line's
 * length, which the reel uses to size its scenes. A line is only sent to the
 * API when its text, voice, style or provider changed since the last run â€”
 * every call costs money, an unchanged line costs nothing.
 *
 * Providers:
 *   openai â€” gpt-4o-mini-tts. The delivery direction travels in its own
 *            `instructions` field, so it is never spoken.
 *   gemini â€” gemini-3.8-flash-tts. Native-sounding Arabic, but it speaks any
 *            direction put in the prompt and refuses a system instruction, so
 *            STYLE is ignored. The key's daily TTS quota is small.
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const MODELS = { openai: 'gpt-4o-mini-tts', gemini: 'gemini-3.8-flash-tts' }
const MAX_WAIT_S = 90 // longer than this on a 429 means a daily quota: stop, don't hang

const [name, ...flags] = process.argv.slice(2)
if (!name) { console.error('usage: node --env-file=../.env.local scripts/voiceover.mjs <reel-name> [--only id,id]'); process.exit(1) }
const only = flags[0] === '--only' ? new Set(flags[1].split(',')) : null

const { LINES, VOICE, STYLE, PROVIDER, SPEED = 1 } = await import(pathToFileURL(path.resolve(`src/reels/${name}.script.ts`)).href)
const model = MODELS[PROVIDER]
if (!model) { console.error(`unknown PROVIDER ${PROVIDER}`); process.exit(1) }
const key = PROVIDER === 'openai' ? process.env.OPENAI_API_KEY : process.env.GEMINI_API_KEY
if (!key) { console.error(`no API key for ${PROVIDER} (pass --env-file=../.env.local)`); process.exit(1) }

const outDir = path.resolve('public/vo', name)
const manifestPath = path.resolve(`src/reels/${name}.vo.json`)
mkdirSync(outDir, { recursive: true })
const old = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { lines: {} }
const lines = {}
const save = () => writeFileSync(manifestPath, JSON.stringify({ provider: PROVIDER, model, voice: VOICE, lines }, null, 2) + '\n')

for (const [id, line] of Object.entries(LINES)) {
  const hash = createHash('sha1').update([PROVIDER, model, VOICE, STYLE, SPEED, line.say].join('\n')).digest('hex').slice(0, 12)
  const file = path.join(outDir, `${id}.wav`)
  if ((old.lines[id]?.hash === hash && existsSync(file)) || (only && !only.has(id))) {
    if (old.lines[id]) lines[id] = old.lines[id]
    console.log(`=  ${id} (kept${old.lines[id] ? `, ${old.lines[id].seconds}s` : ', missing'})`)
    continue
  }
  const wav = PROVIDER === 'openai' ? await openai(line.say) : await gemini(line.say)
  writeFileSync(file, wav)
  lines[id] = { hash, seconds: Math.round(wav.readUInt32LE(40) / wav.readUInt32LE(28) * 100) / 100 }
  console.log(`+  ${id} ${lines[id].seconds}s`)
  save() // after every line, so a quota stop never loses what was already paid for
}
save()
console.log(`wrote ${path.relative(process.cwd(), manifestPath)}`)

async function openai(text) {
  return withRetry(() => fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, voice: VOICE, input: text, instructions: STYLE, speed: SPEED, response_format: 'pcm' }),
  }), async res => pcmToWav(Buffer.from(await res.arrayBuffer()), 24000))
}

async function gemini(text) {
  return withRetry(() => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
      },
    }),
  }), async res => {
    const audio = (await res.json())?.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.data)?.inlineData
    if (!audio?.data) throw new Error('Gemini returned no audio')
    const rate = parseInt(audio.mimeType?.match(/rate=(\d+)/)?.[1] ?? '24000', 10) || 24000
    return pcmToWav(Buffer.from(audio.data, 'base64'), rate)
  })
}

async function withRetry(request, read) {
  for (let attempt = 1; ; attempt++) {
    const res = await request()
    if (res.ok) return read(res)
    const body = await res.text().catch(() => '')
    const retryable = res.status === 429 || res.status >= 500
    // Gemini says how long to wait ("retryDelay": "37s"); OpenAI in a header.
    const wait = Number(body.match(/"retryDelay":\s*"(\d+)/)?.[1] ?? res.headers.get('retry-after') ?? 0) || 5 * attempt
    if (!retryable || attempt >= 4 || wait > MAX_WAIT_S) {
      throw new Error(`${PROVIDER} TTS failed: HTTP ${res.status}${wait > MAX_WAIT_S ? ` (quota resets in ~${Math.round(wait / 60)} min)` : ''} ${body.slice(0, 400)}`)
    }
    console.log(`   HTTP ${res.status}, retrying in ${wait}s`)
    await new Promise(r => setTimeout(r, (wait + 1) * 1000))
  }
}

/** Raw 16-bit mono PCM â†’ WAV, with the silence before and after the voice cut to 60 ms. */
function pcmToWav(raw, sampleRate) {
  const n = raw.length >> 1, keep = Math.round(sampleRate * 0.06), loud = i => Math.abs(raw.readInt16LE(i * 2)) > 500
  let a = 0, b = n - 1
  while (a < n && !loud(a)) a++
  while (b > a && !loud(b)) b--
  const pcm = raw.subarray(Math.max(0, a - keep) * 2, Math.min(n, b + keep) * 2)
  const h = Buffer.alloc(44)
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8)
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22)
  h.writeUInt32LE(sampleRate, 24); h.writeUInt32LE(sampleRate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34)
  h.write('data', 36); h.writeUInt32LE(pcm.length, 40)
  return Buffer.concat([h, pcm])
}
