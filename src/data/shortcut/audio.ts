/**
 * English Shortcut's recorded voices. Every fixed English line of the 30 days (words, the five sentences, both
 * roles of each conversation, the speech lines) is recorded once with OpenAI (scripts/gen-shortcut-audio.mjs)
 * into public/shortcut/audio, at two speeds. The file name is a hash of voice and text, so the app finds a
 * line's file from the text alone; RECORDED (audio-keys.ts, written by the script) says which exist, so a
 * line that was never recorded (a speech line with the student's name in it) goes straight to the device's
 * voice instead of waiting for a 404.
 */

export type Voice = 'teacher' | 'A' | 'B'
export type Speed = 'slow' | 'normal'

/** OpenAI voice of each role: the teacher (words, sentences, speech), and the conversation's two speakers. */
export const OPENAI_VOICE: Record<Voice, string> = { teacher: 'ash', A: 'echo', B: 'nova' }

/** FNV-1a, 32 bits, hex: small, the same in Node and the browser. */
function fnv(s: string) {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 }
  return h.toString(16).padStart(8, '0')
}

export const audioKey = (voice: Voice, text: string) => fnv(`${voice}|${text.trim()}`)
export const audioPath = (key: string, speed: Speed) => `/shortcut/audio/${key}-${speed}.mp3`
