// Lesson auto-editor (Windows prototype). Watches Downloads for the studio's recordings (lakaart-lesson-*.webm),
// cuts dead air, evens the voice, adds the optional intro / outro / logo and exports a 1080p MP4 to
// Desktop\LESSONS-EXPORT. Needs FFmpeg on PATH (winget install Gyan.FFmpeg).
//   node tools/lesson-editor/edit.mjs            watch Downloads
//   node tools/lesson-editor/edit.mjs file.webm  edit one file
// Captions: the edited voice is transcribed with OpenAI Whisper (key OPENAI_API_KEY from .env.local; the audio of the
// lesson is sent to OpenAI) and burned in; an .srt is saved too. Off by default; add --captions to turn them on.
// Optional files in tools/lesson-editor/assets: intro.mp4, outro.mp4, logo.png (corner logo).
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync, unlinkSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const DL = join(homedir(), 'Downloads')
const OUT = join(homedir(), 'Desktop', 'LESSONS-EXPORT')
const RAW = join(OUT, 'raw')
const A = n => join(HERE, 'assets', n)
const SILENCE_DB = -38, MIN_SILENCE = 1.3, PAD = 0.3   // cut pauses longer than 1.3 s, keep 0.3 s around speech
mkdirSync(RAW, { recursive: true })

const run = (cmd, args) => spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28 })
const duration = f => {
  // browser recordings (.webm) have no duration in their header, so read the real length by decoding once
  const h = parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).stdout)
  if (h > 0 && Number.isFinite(h)) return h
  const t = [...run('ffmpeg', ['-hide_banner', '-i', f, '-f', 'null', '-']).stderr.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].pop()
  return t ? +t[1] * 3600 + +t[2] * 60 + +t[3] : 0
}

/** Speech spans of the file: everything outside silences longer than MIN_SILENCE. */
function keepSpans(file, total) {
  const r = run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', `silencedetect=noise=${SILENCE_DB}dB:d=${MIN_SILENCE}`, '-f', 'null', '-'])
  const starts = [...r.stderr.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1])
  const ends = [...r.stderr.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1])
  const spans = []
  let at = 0
  starts.forEach((s, i) => {
    const e = ends[i] ?? total
    if (s - at > 0.2) spans.push([Math.max(0, at - PAD * (at ? 1 : 0)), Math.min(total, s + PAD)])
    at = e
  })
  if (total - at > 0.2) spans.push([Math.max(0, at - PAD), total])
  return spans.length ? spans : [[0, total]]
}


const NO_CAPTIONS = !process.argv.includes('--captions')   // off unless asked: the lesson shows its own text
const key = () => {
  if (process.env.OPENAI_API_KEY) return process.env.OPENAI_API_KEY
  try { return readFileSync(join(HERE, '..', '..', '.env.local'), 'utf8').match(/^OPENAI_API_KEY=(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, '') } catch { return '' }
}
const stamp = t => { const ms = Math.round(t * 1000), p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}` }
/** Whisper on the already-edited video: its timestamps are the final timeline, so no mapping is needed. */
async function captions(video, srt) {
  const k = key(); if (!k) { console.log('  no OPENAI_API_KEY: captions skipped'); return false }
  const mp3 = video.replace(/\.mp4$/, '.tmp.mp3')
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-vn', '-ac', '1', '-ar', '16000', '-b:a', '48k', mp3])
  const fd = new FormData()
  fd.append('file', new Blob([readFileSync(mp3)]), 'audio.mp3'); fd.append('model', 'whisper-1'); fd.append('response_format', 'verbose_json')
  const r = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${k}` }, body: fd })
  unlinkSync(mp3)
  if (!r.ok) { console.log('  captions failed:', (await r.text()).slice(0, 200)); return false }
  const segs = (await r.json()).segments ?? []
  const lines = []
  segs.forEach((g, i) => {
    const text = g.text.trim(); if (!text) return
    // long segments are split in readable chunks of ~7 words, timed in proportion
    const words = text.split(/\s+/), n = Math.ceil(words.length / 7), per = (g.end - g.start) / n
    for (let j = 0; j < n; j++) lines.push([g.start + j * per, g.start + (j + 1) * per, words.slice(j * 7, j * 7 + 7).join(' ')])
  })
  writeFileSync(srt, lines.map((l, i) => `${i + 1}\n${stamp(l[0])} --> ${stamp(l[1])}\n${l[2]}\n`).join('\n'), 'utf8')
  console.log(`  captions: ${lines.length} lines`)
  return lines.length > 0
}

async function edit(file, opts = {}) {
  const name = opts.name ?? basename(file).replace(/\.\w+$/, '')
  const total = duration(file)
  if (!(total > 1)) return console.log('  skipped (empty recording):', file)
  const spans = keepSpans(file, total)
  const kept = spans.reduce((t, [a, b]) => t + b - a, 0)
  console.log(`  ${total.toFixed(0)}s recorded → ${kept.toFixed(0)}s after cutting ${spans.length - 1} pause(s)`)

  const logo = existsSync(A('logo.png'))
  const parts = spans.map(([a, b], i) =>
    `[0:v]trim=${a}:${b},setpts=PTS-STARTPTS,fps=30[v${i}];[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS[a${i}]`)
  const join_ = spans.map((_, i) => `[v${i}][a${i}]`).join('') + `concat=n=${spans.length}:v=1:a=1[cv][ca]`
  const fit = `[cv]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0xFBF6EC${logo ? '[b];[1:v]scale=150:-1[lg];[b][lg]overlay=W-w-30:30' : ''}[vout]`
  const audio = '[ca]anull[aout]'   // the voice is left exactly as recorded: no noise reduction, gate or loudness change (they spoiled it)
  const main = join(OUT, `${name}.main.mp4`)
  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', file, ...(logo ? ['-i', A('logo.png')] : []),
    '-filter_complex', [...parts, join_, fit, audio].join(';'), '-map', '[vout]', '-map', '[aout]',
    '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', main]
  const r = run('ffmpeg', args)
  if (r.status !== 0) return console.log('  FAILED:', r.stderr.slice(-400))

  // captions burned into the edited clip, .srt kept beside the export
  const srt = join(OUT, `${name}.srt`)
  if (!NO_CAPTIONS && await captions(main, srt)) {
    const cap = main.replace('.main.mp4', '.cap.mp4')
    const esc = srt.replaceAll('\\', '/').replace(':', '\\:')
    const c = run('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', main, '-vf',
      `subtitles='${esc}':force_style='FontName=Segoe UI,FontSize=22,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H80401A0E,BorderStyle=3,Outline=3,MarginV=40'`,
      '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', cap])
    if (c.status === 0) { unlinkSync(main); renameSync(cap, main) } else console.log('  burn-in failed, exporting without:', c.stderr.slice(-300))
  }

  // intro / outro, when present
  const clips = [A('intro.mp4'), main, A('outro.mp4')].filter(existsSync)
  const final = join(OUT, `${name}.mp4`)
  if (clips.length === 1) renameSync(main, final)
  else {
    const f = clips.map((_, i) => `[${i}:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30,setsar=1[v${i}];[${i}:a]aresample=48000[a${i}]`).join(';')
    const c = run('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...clips.flatMap(x => ['-i', x]),
      '-filter_complex', `${f};${clips.map((_, i) => `[v${i}][a${i}]`).join('')}concat=n=${clips.length}:v=1:a=1[v][a]`,
      '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', final])
    if (c.status !== 0) return console.log('  intro/outro FAILED:', c.stderr.slice(-400))
    unlinkSync(main)
  }
  if (!opts.keep) renameSync(file, join(RAW, basename(file)))   // recordings from the watched folder go to raw; files you point at stay where they are
  console.log('  ✔ exported:', final)
}

const arg = process.argv.slice(2).find(a => !a.startsWith('--'))
const cutsArg = process.argv.find(a => a.startsWith('--cuts='))
if (arg) {
  console.log('Editing', arg)
  // --cuts=461,726 (seconds in the original) splits the recording into parts, each edited on its own: name-part1, name-part2 ...
  const cuts = cutsArg ? cutsArg.slice(7).split(',').map(Number).filter(n => n > 0).sort((a, b) => a - b) : []
  if (!cuts.length) await edit(arg, { keep: true })
  else {
    const total = duration(arg), edges = [0, ...cuts, total], base = basename(arg).replace(/\.\w+$/, '')
    for (let i = 0; i < edges.length - 1; i++) {
      const part = join(OUT, `${base}.tmp-part${i + 1}.mp4`)
      console.log(`Part ${i + 1}: ${edges[i].toFixed(0)}s → ${edges[i + 1].toFixed(0)}s`)
      const r = run('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-ss', String(edges[i]), '-to', String(edges[i + 1]), '-i', arg, '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '17', '-c:a', 'aac', '-b:a', '192k', part])
      if (r.status !== 0) { console.log('  cut failed', r.stderr.slice(-300)); continue }
      await edit(part, { keep: true, name: `${base}-part${i + 1}` }); unlinkSync(part)
    }
  }
}
else {
  console.log(`Watching ${DL} for lakaart-lesson-*.webm … (Ctrl+C to stop)\nExports go to ${OUT}`)
  const busy = new Set(), sizes = new Map()
  setInterval(async () => {
    for (const f of readdirSync(DL).filter(x => /^lakaart-lesson-.*\.webm$/.test(x))) {
      const p = join(DL, f), s = statSync(p).size
      if (busy.has(p) || sizes.get(p) !== s) { sizes.set(p, s); continue }   // wait until the download stops growing
      busy.add(p); console.log('New recording:', f); try { await edit(p) } catch (e) { console.log('  error', e.message) } busy.delete(p)
    }
  }, 3000)
}
