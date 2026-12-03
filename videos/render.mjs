/**
 * Renders a video folder's index.html to a 1080×1920 30 fps MP4.
 *
 * Each page exposes renderFrame(t), DURATION and optionally AUDIO (a file
 * name inside the folder). This steps through renderFrame in headless Chrome,
 * screenshots each frame and pipes the PNGs straight into ffmpeg, so motion is
 * exact and nothing depends on real-time playback. The voice is padded with
 * silence to the full length; a page without AUDIO gets a silent track,
 * because some upload flows reject video-only files.
 *
 *   node videos/render.mjs videos/<folder> [out.mp4]
 *
 * Needs installed Chrome (as the e2e suite does) and ffmpeg: on PATH, in
 * FFMPEG_PATH, or resolvable as the `ffmpeg-static` package.
 */
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const FPS = 30;
const dir = path.resolve(process.argv[2] ?? '.');
const out = path.resolve(process.argv[3] ?? path.join(dir, `${path.basename(dir)}.mp4`));

function ffmpegPath() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  try { return createRequire(import.meta.url)('ffmpeg-static'); } catch { return 'ffmpeg'; }
}

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(dir, 'index.html')).href + '?render=1');
await page.waitForFunction(() => window.__ready === true, null, { timeout: 60_000 });

const { duration, audio, fonts } = await page.evaluate(() =>
  ({ duration: window.DURATION, audio: window.AUDIO ?? null, fonts: window.__fonts }));
for (const [name, ok] of fonts) if (!ok) console.warn(`warning: ${name} did not load, using a fallback font`);
const frames = Math.round(duration * FPS);

const audioIn = audio ? ['-i', path.join(dir, audio)] : ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo'];
const ff = spawn(ffmpegPath(), [
  '-y', '-loglevel', 'error',
  '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
  ...audioIn,
  '-map', '0:v', '-map', '1:a', '-af', 'apad', '-t', String(duration),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
  '-movflags', '+faststart', out,
], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((resolve, reject) =>
  ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${code}`)))));

for (let i = 0; i < frames; i++) {
  await page.evaluate((t) => window.renderFrame(t), i / FPS);
  const png = await page.screenshot({ type: 'png' });
  if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % FPS === 0) process.stdout.write(`\rframe ${i}/${frames}`);
}
ff.stdin.end();
await done;
await browser.close();
console.log(`\rwrote ${out} (${frames} frames, ${duration}s @ ${FPS} fps${audio ? `, audio: ${audio}` : ''})`);
