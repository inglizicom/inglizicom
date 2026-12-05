'use client'

/* The hero's silent loop (rendered with Remotion: videos/trailer, composition
   HomeLoop). It plays by itself, has a pause button, and stays a still picture
   for visitors who ask their device for less motion. */

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export default function HeroLoop() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.play().catch(() => {})
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className="ig-pop relative w-full max-w-[540px] mx-auto aspect-square bg-[#FBF6EC] shadow-[12px_12px_0_0_#A3262A] [animation-delay:200ms]">
      <video ref={ref} muted loop playsInline preload="metadata" poster="/home/hero-poster.jpg"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        aria-label="اسمع، ردّد، تكلّم: يوم من تحدي 30 يومًا" className="h-full w-full object-cover">
        <source src="/home/hero.mp4" type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? 'إيقاف الحركة' : 'تشغيل الحركة'}
        className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center bg-[#0E1240]/80 text-white hover:bg-[#0E1240]">
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </div>
  )
}
