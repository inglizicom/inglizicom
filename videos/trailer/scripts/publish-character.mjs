/**
 * Puts the character's scenes on the website: character/scenes/<name>.png
 * becomes public/home/art/<name>.jpg.
 * A redrawn picture needs a new file name, or caches keep showing the old one.
 *
 *   node scripts/publish-character.mjs        (needs ffmpeg on PATH)
 */
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

for (const file of readdirSync('character/scenes').filter(f => f.endsWith('.png'))) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `character/scenes/${file}`, '-vf', 'scale=640:-2', '-q:v', '4', `../../public/home/art/${file.replace('.png', '.jpg')}`]);
  console.log('ok', file);
}
