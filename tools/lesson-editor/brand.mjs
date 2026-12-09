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

// Intro 3.5 s: paper, the logo fades in and drifts up slightly, a saffron line draws under it.
run(['-f', 'lavfi', '-i', 'color=c=0xFBF6EC:s=1920x1080:d=3.5:r=30', '-loop', '1', '-t', '3.5', '-i', BLACK, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '3.5',
  '-filter_complex', "[1:v]scale=1100:-1,format=rgba,fade=t=in:st=0.2:d=0.9:alpha=1,fade=t=out:st=3.1:d=0.4:alpha=1[lg];[0:v][lg]overlay=x=(W-w)/2:y='(H-h)/2-40+30*(1-min(t/1.2\,1))'[a];[a]drawbox=x=(1920-760)/2:y=720:w='760*min(max(t-0.8\,0)/1.2\,1)':h=10:color=0xF2B300:t=fill[v]",
  '-map', '[v]', '-map', '2:a', ...V, intro], 'intro')
// Outro 4 s: navy, white logo, saffron line and the address.
run(['-f', 'lavfi', '-i', 'color=c=0x0E1240:s=1920x1080:d=4:r=30', '-loop', '1', '-t', '4', '-i', WHITE, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '4',
  '-filter_complex', "[1:v]scale=1000:-1,format=rgba,fade=t=in:st=0.2:d=0.8:alpha=1,fade=t=out:st=3.6:d=0.4:alpha=1[lg];[0:v][lg]overlay=x=(W-w)/2:y=(H-h)/2-60[a];[a]drawbox=x=(1920-700)/2:y=700:w='700*min(max(t-0.6\,0)/1.0\,1)':h=8:color=0xF2B300:t=fill,drawtext=fontfile=C\\\\:/Windows/Fonts/segoeuib.ttf:text=www.inglizi.com:fontsize=54:fontcolor=0xF2B300:x=(w-text_w)/2:y=760:enable='gte(t\,1.2)'[v]",
  '-map', '[v]', '-map', '2:a', ...V, outro], 'outro')
// Main: the recording as it is (voice untouched), a faint logo drifting through the middle.
run(['-i', src, '-loop', '1', '-i', WHITE, '-filter_complex',
  "[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x0E1240,fps=30[b];[1:v]scale=520:-1,format=rgba,colorchannelmixer=rr=0.45:gg=0.45:bb=0.45:aa=0.24[w];[b][w]overlay=x='(W-w)/2+260*sin(t/3.1)':y='(H-h)/2+110*sin(t/4.7)':shortest=1[v]",
  '-map', '[v]', '-map', '0:a', ...V, main], 'main')
// Join.
run(['-i', intro, '-i', main, '-i', outro, '-filter_complex', '[0:v][0:a][1:v][1:a][2:v][2:a]concat=n=3:v=1:a=1[v][a]', '-map', '[v]', '-map', '[a]', ...V, final], 'join')
for (const f of [intro, outro, main]) unlinkSync(f)
console.log('✔', final)
