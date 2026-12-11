'use client'

/* Voice for English Shortcut: the sentence read aloud (the recorded OpenAI voices, slow or normal, or the device's English voice for a line with no recording), the student's
   own recording with playback, and a speaking score. The score uses the browser's speech recognition where it
   exists (Chrome, Edge, Safari): what it heard is compared with the target sentence word by word. Where it does not
   exist the student rates themselves instead, so nothing blocks. Nothing leaves the device. */

import { useCallback, useEffect, useRef, useState } from 'react'
import { audioKey, audioPath, type Voice } from '@/data/shortcut/audio'
import { RECORDED } from '@/data/shortcut/audio-keys'
import { mediaError } from './media-help'

/* The recorded voice (OpenAI, public/shortcut/audio) plays when the line has one; `pitch` > 1 is how the
   conversation asks for its second speaker, so it picks voice B first. `rate` 0.8 and below takes the slow
   recording. Everything else falls back to the device's voice. */
let current: HTMLAudioElement | null = null
let finish: (() => void) | null = null

function recorded(text: string, pitch: number) {
  const order: Voice[] = pitch > 1 ? ['B', 'teacher', 'A'] : ['teacher', 'A', 'B']
  for (const v of order) { const k = audioKey(v, text); if (RECORDED.has(k)) return k }
  return null
}

export function speak(text: string, rate = 0.9, pitch = 1): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()
  stopSpeaking()
  const key = recorded(text, pitch)
  if (key) return new Promise(res => {
    const a = new Audio(audioPath(key, rate <= 0.8 ? 'slow' : 'normal'))
    if (rate < 0.7) a.playbackRate = 0.85
    current = a
    const done = () => { if (current === a) current = null; if (finish === done) finish = null; res() }
    finish = done
    a.onended = done
    a.onerror = () => { if (current === a) { current = null; finish = null; deviceSpeak(text, rate, pitch).then(res) } else res() }
    a.play().catch(() => { if (current === a) { current = null; finish = null; deviceSpeak(text, rate, pitch).then(res) } else res() })
  })
  return deviceSpeak(text, rate, pitch)
}

function deviceSpeak(text: string, rate: number, pitch: number): Promise<void> {
  return new Promise(res => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return res()
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const v = window.speechSynthesis.getVoices().filter(x => x.lang.startsWith('en'))
    u.voice = v.find(x => /Google US|Samantha|Aria|Jenny|en-US/i.test(x.name + x.lang)) ?? v[0] ?? null
    u.lang = 'en-US'; u.rate = rate; u.pitch = pitch
    u.onend = () => res(); u.onerror = () => res()
    window.speechSynthesis.speak(u)
  })
}
export const stopSpeaking = () => {
  if (current) { current.pause(); current = null }
  if (finish) { const f = finish; finish = null; f() }
  try { window.speechSynthesis.cancel() } catch {}
}

const words = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean)

/** 0–100: how much of the target the speaker said, in order (longest common subsequence of the words). */
export function similarity(target: string, said: string) {
  const a = words(target), b = words(said)
  if (!a.length || !b.length) return 0
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0))
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
  return Math.round((dp[a.length][b.length] / a.length) * 100)
}

type Rec = { start: () => void; stop: () => void; abort: () => void; onresult: ((e: any) => void) | null; onend: (() => void) | null; onerror: (() => void) | null; lang: string; interimResults: boolean; continuous: boolean }

export type RecState = 'idle' | 'recording' | 'done'

/** Record the student, keep the audio for playback, and (where possible) what the browser heard. */
export function useRecorder() {
  const [state, setState] = useState<RecState>('idle')
  const [url, setUrl] = useState<string | null>(null)
  const [heard, setHeard] = useState('')
  const [canScore, setCanScore] = useState(false)
  const [error, setError] = useState('')
  const media = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const rec = useRef<Rec | null>(null)
  const text = useRef('')

  useEffect(() => { setCanScore(!!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)) }, [])
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  const start = useCallback(async () => {
    setError(''); setHeard(''); text.current = ''
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      chunks.current = []
      const mr = new MediaRecorder(stream)
      mr.ondataavailable = e => { if (e.data.size) chunks.current.push(e.data) }
      mr.onstop = () => {
        stream.getTracks().forEach(t => t.stop())
        setUrl(old => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(new Blob(chunks.current, { type: mr.mimeType || 'audio/webm' })) })
        setState('done')
      }
      mr.start(); media.current = mr
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SR) {
        const r: Rec = new SR(); r.lang = 'en-US'; r.interimResults = true; r.continuous = true
        r.onresult = (e: any) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; text.current = t.trim(); setHeard(text.current) }
        r.onerror = () => {}; r.onend = () => {}
        try { r.start(); rec.current = r } catch {}
      }
      setState('recording')
    } catch (e) { setError(mediaError(e, false)) }
  }, [])

  const stop = useCallback(() => {
    try { rec.current?.stop() } catch {}
    try { media.current?.state !== 'inactive' && media.current?.stop() } catch {}
  }, [])
  const reset = useCallback(() => { setState('idle'); setUrl(null); setHeard('') }, [])

  return { state, url, heard, canScore, error, start, stop, reset }
}
