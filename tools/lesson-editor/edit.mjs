// Lesson auto-editor (Windows prototype). Watches Downloads for the studio's recordings (lakaart-lesson-*.webm),
// cuts dead air, evens the voice, adds the optional intro / outro / logo and exports a 1080p MP4 to
// Desktop\LESSONS-EXPORT. Needs FFmpeg on PATH (winget install Gyan.FFmpeg).
//   node tools/lesson-editor/edit.mjs            watch Downloads
//   node tools/lesson-editor/edit.mjs file.webm  edit one file
// Optional files in tools/lesson-editor/assets: intro.mp4, outro.mp4, logo.png (corner logo).
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, renameSync, statSync, writeFileSync, unlinkSync } from 'node:fs'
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
const duration = f => parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).stdout)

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

function edit(file) {
  const name = basename(file).replace(/\.\w+$/, '')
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
  const audio = `[ca]highpass=f=70,afftdn=nf=-28,loudnorm=I=-16:TP=-1.5:LRA=11[aout]`
  const main = join(OUT, `${name}.main.mp4`)
  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', file, ...(logo ? ['-i', A('logo.png')] : []),
    '-filter_complex', [...parts, join_, fit, audio].join(';'), '-map', '[vout]', '-map', '[aout]',
    '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', main]
  const r = run('ffmpeg', args)
  if (r.status !== 0) return console.log('  FAILED:', r.stderr.slice(-400))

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
  renameSync(file, join(RAW, basename(file)))
  console.log('  ✔ exported:', final)
}

const arg = process.argv[2]
if (arg) { console.log('Editing', arg); edit(arg) }
else {
  console.log(`Watching ${DL} for lakaart-lesson-*.webm … (Ctrl+C to stop)\nExports go to ${OUT}`)
  const busy = new Set(), sizes = new Map()
  setInterval(() => {
    for (const f of readdirSync(DL).filter(x => /^lakaart-lesson-.*\.webm$/.test(x))) {
      const p = join(DL, f), s = statSync(p).size
      if (busy.has(p) || sizes.get(p) !== s) { sizes.set(p, s); continue }   // wait until the download stops growing
      busy.add(p); console.log('New recording:', f); try { edit(p) } catch (e) { console.log('  error', e.message) } busy.delete(p)
    }
  }, 3000)
}
