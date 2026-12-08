// Draws a sheet with Gemini's image model when OpenAI credits are out. Same jobs file format as make-character.mjs.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
const [jobsFile, outDir] = process.argv.slice(2);
const jobs = JSON.parse(readFileSync(jobsFile, 'utf8'));
mkdirSync(outDir, { recursive: true });
const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';
await Promise.all(jobs.map(async ([name, prompt, refs]) => {
  const parts = [{ text: prompt + ' Output one single image in landscape format.' }];
  for (const r of refs) parts.push({ inline_data: { mime_type: 'image/png', data: readFileSync(r).toString('base64') } });
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts }] }),
  });
  if (!res.ok) { console.error('FAIL', name, res.status, (await res.text()).slice(0, 300)); return; }
  const j = await res.json();
  const img = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData || p.inline_data);
  const b64 = (img?.inlineData || img?.inline_data)?.data;
  if (!b64) { console.error('NOIMG', name, JSON.stringify(j).slice(0, 300)); return; }
  writeFileSync(path.join(outDir, name), Buffer.from(b64, 'base64'));
  console.log('ok', name);
}));
