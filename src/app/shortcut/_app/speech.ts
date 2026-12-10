'use client'

/* Voice for English Shortcut: the sentence read aloud (the device's English voice, slow or normal), the student's
   own recording with playback, and a speaking score. The score uses the browser's speech recognition where it
   exists (Chrome, Edge, Safari): what it heard is compared with the target sentence word by word. Where it does not
   exist the student rates themselves instead, so nothing blocks. Nothing leaves the device. */

import { useCallback, useEffect, useRef, useState } from 'react'

export function speak(text: string, rate = 0.9, pitch = 1): Promise<void> {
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
export const stopSpeaking = () => { try { window.speechSynthesis.cancel() } catch {} }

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
    } catch { setError('اسمح للمتصفح باستعمال الميكروفون ثم أعد المحاولة.') }
  }, [])

  const stop = useCallback(() => {
    try { rec.current?.stop() } catch {}
    try { media.current?.state !== 'inactive' && media.current?.stop() } catch {}
  }, [])
  const reset = useCallback(() => { setState('idle'); setUrl(null); setHeard('') }, [])

  return { state, url, heard, canScore, error, start, stop, reset }
}
