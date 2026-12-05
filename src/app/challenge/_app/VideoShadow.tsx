'use client'

/* Shadowing with a video from the internet, in YouTube's own player: slow it
   down, jump back five seconds, or mark a short part (A to B) and let it repeat
   until the mouth gets it. The video is never copied. */

import { useCallback, useEffect, useRef, useState } from 'react'
import { Repeat, RotateCcw, X } from 'lucide-react'
import type { ShadowVideo } from '@/data/challenge/days'
import { Ar, V } from '../../viiza/_app/kit'
import { Button, Hint, Next } from './ui'

interface Player {
  getCurrentTime(): number
  seekTo(seconds: number, allowSeekAhead: boolean): void
  setPlaybackRate(rate: number): void
  playVideo(): void
  destroy(): void
}
type YouTube = { Player: new (el: HTMLElement, options: Record<string, unknown>) => Player }
type YouTubeWindow = Window & { YT?: YouTube; onYouTubeIframeAPIReady?: () => void }

function loadYouTube(): Promise<YouTube> {
  const w = window as YouTubeWindow
  if (w.YT?.Player) return Promise.resolve(w.YT)
  return new Promise(resolve => {
    const before = w.onYouTubeIframeAPIReady
    w.onYouTubeIframeAPIReady = () => { before?.(); resolve(w.YT!) }
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const s = document.createElement('script')
      s.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(s)
    }
  })
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function VideoShadow({ videos, next }: { videos: ShadowVideo[]; next: () => void }) {
  const [video, setVideo] = useState(videos[0])
  const [ready, setReady] = useState(false)
  const [rate, setRate] = useState(1)
  const [a, setA] = useState<number | null>(null)
  const [b, setB] = useState<number | null>(null)
  const [loops, setLoops] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const player = useRef<Player | null>(null)

  useEffect(() => {
    let gone = false
    setReady(false); setA(null); setB(null); setRate(1)
    loadYouTube().then(YT => {
      if (gone || !box.current) return
      // The player replaces the element it is given, so it gets one of its own.
      const el = document.createElement('div')
      box.current.replaceChildren(el)
      player.current = new YT.Player(el, {
        videoId: video.id, width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com',
        playerVars: { rel: 0, playsinline: 1 },
        events: { onReady: () => { if (!gone) setReady(true) } },
      })
    })
    return () => { gone = true; player.current?.destroy(); player.current = null }
  }, [video.id])

  // The A–B repeat.
  useEffect(() => {
    if (a === null || b === null) return
    const t = setInterval(() => {
      const p = player.current
      if (p && p.getCurrentTime() >= b) { p.seekTo(a, true); setLoops(n => n + 1) }
    }, 200)
    return () => clearInterval(t)
  }, [a, b])

  const now = () => player.current?.getCurrentTime() ?? 0
  const speed = (r: number) => { player.current?.setPlaybackRate(r); setRate(r) }
  const back = () => { player.current?.seekTo(Math.max(0, now() - 5), true); player.current?.playVideo() }
  const mark = useCallback(() => {
    const t = player.current?.getCurrentTime() ?? 0
    if (a === null) { setA(t); return }
    if (t - a < 1) return
    setB(t); setLoops(0); player.current?.seekTo(a, true); player.current?.playVideo()
  }, [a])

  return (
    <>
      <Hint>{video.hint ?? 'شاهد مرة كاملة. ثم اختر جملة قصيرة، حدّد بدايتها ونهايتها، ورددها مع المتكلم خمس مرات.'}</Hint>
      <div ref={box} className="aspect-video w-full bg-black" />
      <div className="mt-1 text-[12px] font-bold" style={{ color: V.grey }}>{video.title} · {video.by} · {video.minutes} min</div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[0.5, 0.75, 1].map(r => <Button key={r} tone={rate === r ? 'navy' : 'line'} disabled={!ready} onClick={() => speed(r)}>{r === 1 ? 'Normal' : `${r}×`}</Button>)}
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
        <Button tone="line" disabled={!ready} onClick={back}><RotateCcw size={16} /> Back 5s</Button>
        {b === null
          ? <Button tone={a === null ? 'line' : 'saff'} disabled={!ready} onClick={mark}><Repeat size={16} /> {a === null ? 'Start here (A)' : `End here · A ${clock(a)}`}</Button>
          : <Button tone="red" onClick={() => { setA(null); setB(null) }}><X size={16} /> Stop repeating</Button>}
      </div>
      {a !== null && b !== null && <Ar className="mt-2 text-center text-[13px] font-bold" style={{ color: V.red }}>{`يتكرر المقطع ${clock(a)} – ${clock(b)} · أعيد ${loops} مرة`}</Ar>}

      {videos.length > 1 && (
        <div className="mt-3 space-y-1">
          {videos.filter(v => v.id !== video.id).map(v => (
            <button key={v.id} onClick={() => setVideo(v)} className="block w-full border bg-white px-3 py-2 text-left text-[13px] font-bold" style={{ borderColor: V.line }}>
              Another video: {v.title} · {v.minutes} min
            </button>
          ))}
        </div>
      )}
      <Next onClick={next} />
    </>
  )
}
