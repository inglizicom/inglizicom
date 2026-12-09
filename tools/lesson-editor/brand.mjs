// Brand a recording without touching its voice or timing: intro, a faint logo floating in the middle, outro.
//   node tools/lesson-editor/brand.mjs "path\to\video.mp4"   ->  Desktop\LESSONS-EXPORT\<name>-branded.mp4
// The audio is the original track (re-encoded to AAC, no filters). Intro and outro are made here from assets/logo-*.png.
import { spawnSync } from 'node:child_process'
import { mkdirSync, unlinkSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = join(homedir(), 'Desktop', 'LESSONS-EXPORT'); mkdirSync(OUT, { recursive: true })
const src = process.argv[2]
if (!src) { console.log('usage: node brand.mjs video.mp4'); process.exit(1) }
const name = basename(src).replace(/\.\w+$/, '')
const run = (args, label) => { const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], { encoding: 'utf8' }); if (r.status !== 0) { console.log(label, 'FAILED:', r.stderr.slice(-500)); process.exit(1) } }
const BLACK = join(HERE, 'assets', 'logo-black.png'), WHITE = join(HERE, 'assets', 'logo-white.png')
const V = ['-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2']
const intro = join(OUT, `${name}.intro.mp4`), outro = join(OUT, `${name}.outro.mp4`), main = join(OUT, `${name}.main.mp4`), final = join(OUT, `${name}-branded.mp4`)

// Intro: the Remotion film (Inglizi.com, LA KAART, the teacher), 5 s, with three soft sounds. Render it with: cd videos/trailer && node scripts/render-intro.mjs
const SFX = join(HERE, '..', '..', 'videos', 'trailer', 'public', 'sfx')
run(['-i', join(HERE, 'assets', 'intro-brand.mp4'), '-i', join(SFX, 'pop.wav'), '-i', join(SFX, 'impact.wav'), '-i', join(SFX, 'pop-high.wav'),
  '-filter_complex', '[1:a]adelay=300|300,volume=0.5[a1];[2:a]adelay=1600|1600,volume=0.45[a2];[3:a]adelay=3300|3300,volume=0.5[a3];[a1][a2][a3]amix=inputs=3:normalize=0:duration=longest,aformat=sample_rates=48000:channel_layouts=stereo,apad=pad_dur=6[a]',
  '-map', '0:v', '-map', '[a]', '-t', '5', ...V, intro], 'intro')
// Outro 4 s: navy, white logo, saffron line and the address.
run(['-f', 'lavfi', '-i', 'color=c=0x0E1240:s=1920x1080:d=4:r=30', '-loop', '1', '-t', '4', '-i', WHITE, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '4',
  '-filter_complex', "[1:v]scale=1000:-1,format=rgba,fade=t=in:st=0.2:d=0.8:alpha=1,fade=t=out:st=3.6:d=0.4:alpha=1[lg];[0:v][lg]overlay=x=(W-w)/2:y=(H-h)/2-60[a];[a]drawbox=x=(1920-700)/2:y=700:w='700*min(max(t-0.6\,0)/1.0\,1)':h=8:color=0xF2B300:t=fill,drawtext=fontfile=C\\\\:/Windows/Fonts/segoeuib.ttf:text=www.inglizi.com:fontsize=54:fontcolor=0xF2B300:x=(w-text_w)/2:y=760:enable='gte(t\,1.2)'[v]",
  '-map', '[v]', '-map', '2:a', ...V, outro], 'outro')
// Main: the recording as it is (voice untouched). A small faint logo rests in one place for 7 s, glides to the next, rests again.
const total = parseFloat(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], { encoding: 'utf8' }).stdout) || 120
const SPOTS = [[0.30, 0.38], [0.62, 0.58], [0.40, 0.72], [0.66, 0.34], [0.26, 0.60], [0.55, 0.45]]   // top-left of the logo, as a share of the free area
const HOLD = 7, MOVE = 1.6, N = Math.ceil(total / (HOLD + MOVE)) + 1
const pos = axis => {
  // piecewise: segment k holds at SPOTS[k] for HOLD s, then eases to SPOTS[k+1] for MOVE s
  let e = String(SPOTS[(N - 1) % SPOTS.length][axis])
  for (let k = N - 2; k >= 0; k--) {
    const a = SPOTS[k % SPOTS.length][axis], b = SPOTS[(k + 1) % SPOTS.length][axis], t0 = k * (HOLD + MOVE)
    const p = `clip((t-${t0 + HOLD})/${MOVE},0,1)`
    e = `if(lt(t,${t0 + HOLD + MOVE}),${a}+(${b}-${a})*(${p}*${p}*(3-2*${p})),${e})`
  }
  return e
}
run(['-i', src, '-loop', '1', '-i', WHITE, '-filter_complex',
  `[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x0E1240,fps=30[b];[1:v]scale=340:-1,format=rgba,colorchannelmixer=rr=0.45:gg=0.45:bb=0.45:aa=0.22[w];[b][w]overlay=x='(W-w)*(${pos(0)})':y='(H-h)*(${pos(1)})':shortest=1[v]`,
  '-map', '[v]', '-map', '0:a', ...V, main], 'main')
// Join.
run(['-i', intro, '-i', main, '-i', outro, '-filter_complex', '[0:v][0:a][1:v][1:a][2:v][2:a]concat=n=3:v=1:a=1[v][a]', '-map', '[v]', '-map', '[a]', ...V, final], 'join')
for (const f of [intro, outro, main]) unlinkSync(f)
console.log('✔', final)
