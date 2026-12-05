'use client'

/* A silent explaining loop from public/home (rendered with Remotion:
   videos/trailer, src/home). It plays only while on screen, has a pause button,
   and stays a still picture for visitors who ask their device for less motion. */

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export default function Loop({ name, label, className = '' }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!stopped.current) v.play().catch(() => {})
    }, { threshold: 0.4 })
    seen.observe(v)
    return () => seen.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    stopped.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className={`relative aspect-square bg-[#FBF6EC] ${className}`}>
      <video ref={ref} muted loop playsInline preload="none" poster={`/home/${name}${name === 'hero' ? '-poster' : ''}.jpg`}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label={label} className="h-full w-full object-cover">
        <source src={`/home/${name}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? 'إيقاف الحركة' : 'تشغيل الحركة'}
        className={`absolute left-2 ${name === 'hero' ? 'bottom-[18%]' : 'bottom-2'} flex h-8 w-8 items-center justify-center bg-[#0E1240]/80 text-white hover:bg-[#0E1240]`}>
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
    </div>
  )
}
