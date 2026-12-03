/**
 * Fallback Darija voice-over with OpenAI gpt-4o-mini-tts, for when the Gemini
 * free tier (10 requests/day) is used up. Same script format as make-voice.mjs.
 *
 *   node --env-file=../../.env.local scripts/make-voice-openai.mjs <script.txt> <out.wav> [voice]
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [scriptFile, out, voice = 'ash'] = process.argv.slice(2);
const res = await fetch('https://api.openai.com/v1/audio/speech', {
  method: 'POST',
  headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'gpt-4o-mini-tts', voice, response_format: 'wav',
    input: readFileSync(scriptFile, 'utf8').trim(),
    instructions:
      'Voice-over for an energetic brand video of a Moroccan English academy. Speak Moroccan Darija with a natural Moroccan accent ' +
      '(not Modern Standard Arabic, not Egyptian). Upbeat, confident, warm, fast-paced like an Instagram reel; very short pauses between lines. ' +
      'Say the English book names (LA KAART English, PIIRMI English, VIIZA English) clearly. Read every line; do not skip any.',
  }),
});
if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
writeFileSync(out, Buffer.from(await res.arrayBuffer()));
console.log('wrote', out);
