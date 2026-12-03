/**
 * Cleans a phone/Auphonic voice recording for a video, without clicks.
 *
 * The earlier pass used ffmpeg's silenceremove, which splices with no fade and
 * leaves a click at every cut. Here pauses are found first, each one is
 * shortened to KEEP seconds, and every piece gets a short fade in/out before
 * the pieces are joined, so a splice can never click. Then: rumble cut,
 * mouth-click removal, de-essing, gentle compression, broadcast loudness.
 *
 *   node scripts/clean-voice.mjs <ffmpeg> <in> <out.wav> <start s> <end s>
 */
import { execFileSync, spawnSync } from 'node:child_process';

const [ffmpeg, input, output, startArg, endArg] = process.argv.slice(2);
const START = Number(startArg), END = Number(endArg);
const KEEP = 0.3; // seconds of pause left between phrases
const FADE = 0.012;

// 1 · find pauses inside [START, END] (quieter than -40 dB for 0.45 s or more)
const probe = spawnSync(ffmpeg, ['-hide_banner', '-ss', String(START), '-to', String(END), '-i', input,
  '-af', 'silencedetect=noise=-40dB:d=0.45', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const starts = [...probe.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
const ends = [...probe.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
const pauses = starts.map((s, i) => [s, ends[i] ?? END - START]).filter(([s, e]) => e > s);

// 2 · keep everything except the middle of each pause
const pieces = [];
let cursor = 0;
for (const [s, e] of pauses) {
  const cutFrom = s + KEEP / 2, cutTo = e - KEEP / 2;
  if (cutTo - cutFrom < 0.05) continue;
  pieces.push([cursor, cutFrom]);
  cursor = cutTo;
}
pieces.push([cursor, END - START]);

// 3 · fade every piece, join, then polish
const chains = pieces.map(([a, b], i) =>
  `[0:a]atrim=${(START + a).toFixed(3)}:${(START + b).toFixed(3)},asetpts=PTS-STARTPTS,` +
  `afade=t=in:d=${FADE},afade=t=out:st=${(b - a - FADE).toFixed(3)}:d=${FADE}[p${i}]`);
const filter = [
  ...chains,
  `${pieces.map((_, i) => `[p${i}]`).join('')}concat=n=${pieces.length}:v=0:a=1[joined]`,
  '[joined]adeclip,highpass=f=75,afftdn=nr=12:nf=-48:tn=1,adeclick=w=55:o=75,deesser=i=0.35:m=0.5:f=0.5,' +
  'acompressor=threshold=-21dB:ratio=2.5:attack=8:release=140:makeup=2,' +
  'loudnorm=I=-15:TP=-1.5:LRA=8,aresample=48000,aformat=channel_layouts=mono[out]',
].join(';');

execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', input, '-filter_complex', filter, '-map', '[out]', output]);
const total = pieces.reduce((t, [a, b]) => t + (b - a), 0);
console.log(`${pauses.length} pauses shortened, ${pieces.length} pieces, ${total.toFixed(2)} s -> ${output}`);
