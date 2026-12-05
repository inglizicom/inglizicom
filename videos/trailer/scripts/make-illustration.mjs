/**
 * Generates illustrations with OpenAI's image model for the illustrated videos.
 * Each job is [file name, prompt]; jobs run in parallel and land in <outDir>.
 *
 *   node --env-file=../../.env.local scripts/make-illustration.mjs <jobs.json> <outDir>
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [jobsFile, outDir] = process.argv.slice(2);
const jobs = JSON.parse(readFileSync(jobsFile, 'utf8'));
mkdirSync(outDir, { recursive: true });

await Promise.all(jobs.map(async ([name, prompt, size = '1024x1536']) => {
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2.6-sunburst', prompt, size, quality: 'medium', n: 1 }),
  });
  if (!res.ok) { console.error('FAIL', name, res.status, (await res.text()).slice(0, 300)); return; }
  const b64 = (await res.json()).data?.[0]?.b64_json;
  writeFileSync(path.join(outDir, name), Buffer.from(b64, 'base64'));
  console.log('ok', name);
}));
