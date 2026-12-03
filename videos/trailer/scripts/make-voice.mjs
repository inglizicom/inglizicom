/**
 * Generates a Darija voice-over with Gemini TTS (voice "Puck", the one picked
 * for the trailer) and writes it as a 24 kHz WAV.
 *
 *   node --env-file=../../.env.local scripts/make-voice.mjs <script.txt> <out.wav>
 *
 * The script file holds one line per beat; lines are read with short pauses.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [scriptFile, out] = process.argv.slice(2);
const SCRIPT = readFileSync(scriptFile, 'utf8').trim();
const STYLE =
  'You are the voice-over of an energetic, warm brand video for a Moroccan English-learning academy. ' +
  'Speak in Moroccan Darija (Moroccan Arabic dialect) with a natural Moroccan accent, not Modern Standard Arabic and not Egyptian or Levantine. ' +
  'Confident, upbeat, friendly, like a young Moroccan creator on Instagram. Keep a lively pace with short natural pauses between lines. ' +
  'Read English book names in a clear English accent.';

const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent', {
  method: 'POST',
  headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ parts: [{ text: `${STYLE}\nRead this script aloud:\n${SCRIPT}` }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } } },
  }),
});
if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
const audio = (await res.json()).candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
if (!audio) throw new Error('Gemini returned no audio');
const rate = parseInt(audio.mimeType?.match(/rate=(\d+)/)?.[1] ?? '24000', 10);
const pcm = Buffer.from(audio.data, 'base64');
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
writeFileSync(out, Buffer.concat([h, pcm]));
console.log(`wrote ${out} (${(pcm.length / 2 / rate).toFixed(2)} s)`);
