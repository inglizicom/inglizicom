/**
 * Draws the academy's lead character (the teacher) with OpenAI's image model,
 * from reference pictures, so he stays the same person in every scene.
 * Each job is [file name, prompt, [reference pictures], size?, quality?].
 *
 *   node --env-file=../../.env.local scripts/make-character.mjs character/sheet.json character
 *   node --env-file=../../.env.local scripts/make-character.mjs character/scenes.json character/scenes
 *   node scripts/publish-character.mjs
 *
 * Look at character/teacher.png before drawing the scenes. It is the reference
 * for every new picture of him: books, videos, site.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [jobsFile, outDir] = process.argv.slice(2);
const jobs = JSON.parse(readFileSync(jobsFile, 'utf8'));
mkdirSync(outDir, { recursive: true });

await Promise.all(jobs.map(async ([name, prompt, refs, size = '1024x1536', quality = 'medium']) => {
  const form = new FormData();
  form.set('model', process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2.6-sunburst');
  form.set('prompt', prompt);
  form.set('size', size);
  form.set('quality', quality);
  // CHARACTER_BACKGROUND=transparent cuts him out, for the animated poses.
  if (process.env.CHARACTER_BACKGROUND) form.set('background', process.env.CHARACTER_BACKGROUND);
  for (const ref of refs) {
    const type = ref.endsWith('.png') ? 'image/png' : 'image/jpeg';
    form.append('image[]', new Blob([readFileSync(ref)], { type }), path.basename(ref));
  }
  const res = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }, body: form,
  });
  if (!res.ok) { console.error('FAIL', name, res.status, (await res.text()).slice(0, 300)); return; }
  writeFileSync(path.join(outDir, name), Buffer.from((await res.json()).data[0].b64_json, 'base64'));
  console.log('ok', name);
}));
