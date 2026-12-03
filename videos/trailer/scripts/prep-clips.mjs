/**
 * Cuts the Mixkit stock clips (free licence, 720p) into the square pieces the
 * "Books · real" video plays: trim, square crop centred on the subject, light
 * sharpen for the 1.28× upscale, no audio. Output: public/clips/<name>.mp4.
 *
 *   node scripts/prep-clips.mjs <dir with <id>.mp4 downloads> <ffmpeg path>
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [srcDir, ffmpeg = 'ffmpeg'] = process.argv.slice(2);
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'clips');
mkdirSync(out, { recursive: true });

// name: [mixkit id, start s, length s, subject centre as fraction of width]
const CLIPS = {
  phone: [47997, 0.3, 3.4, 0.62],
  headache: [6101, 3, 3.4, 0.45],
  reading: [42741, 1, 6.5, 0.52],
  library: [6027, 2, 5.4, 0.5],
  alley: [26821, 2, 4.4, 0.45],
  market: [993, 5, 2, 0.62],
  doctor: [5959, 2, 2.2, 0.38],
  bakery: [21927, 1, 1.8, 0.5],
  blue: [26822, 3, 2.2, 0.5],
  suitcase: [27760, 1, 3.6, 0.6],
  checkin: [23976, 4, 3.8, 0.55],
  smile: [8761, 2, 2.9, 0.5],
  plane: [28000, 2, 2.2, 0.42],
  scan: [8778, 1, 4.6, 0.62],
};

for (const [name, [id, start, len, cx]] of Object.entries(CLIPS)) {
  const x = Math.max(0, Math.min(1280 - 720, Math.round(cx * 1280 - 360)));
  // Frame-accurate seek after the input, constant 30 fps, no B-frames and a
  // keyframe every second: Remotion's frame extractor needs clean timestamps.
  execFileSync(ffmpeg, [
    '-v', 'error', '-y', '-i', path.join(srcDir, `${id}.mp4`), '-ss', String(start), '-t', String(len),
    '-vf', `scale=1280:720,crop=720:720:${x}:0,fps=30,unsharp=5:5:0.5,setpts=PTS-STARTPTS`, '-an',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-bf', '0', '-g', '30', '-r', '30',
    '-pix_fmt', 'yuv420p', '-video_track_timescale', '30000', '-movflags', '+faststart',
    path.join(out, `${name}.mp4`),
  ]);
  console.log('clip', name);
}
