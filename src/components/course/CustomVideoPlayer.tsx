'use client'

/**
 * CustomVideoPlayer
 * -----------------
 * Accepts either a YouTube video ID OR a direct video URL.
 * - YouTube: embedded via youtube-nocookie.com with ALL branding suppressed.
 *   A transparent overlay captures mouse events so the native YouTube controls
 *   are never visible or clickable. Custom HTML controls sit on top.
 *   A brand watermark covers the YouTube logo position (top-left corner).
 * - Local/direct URL: uses a plain <video> element with the same custom controls.
 *
 * Brand colors:
 *   Charcoal  #151313
 *   Yellow    #FCCC42
 *   Warm white #F7F7F5
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Loader2,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

type PlayerMode = 'youtube' | 'local'

interface Props {
  youtubeId?: string
  videoUrl?: string
  /** Poster image shown before play (local mode) */
  poster?: string
  /** Called when the user reaches the end */
  onEnded?: () => void
  /** Autoplay (muted) on mount */
  autoplay?: boolean
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fmtTime(sec: number): string {
  if (!isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function ytCommand(
  iframe: HTMLIFrameElement | null,
  func: string,
  args: unknown[] = [],
) {
  if (!iframe?.contentWindow) return
  iframe.contentWindow.postMessage(
    JSON.stringify({ event: 'command', func, args }),
    'https://www.youtube-nocookie.com',
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function CustomVideoPlayer({
  youtubeId,
  videoUrl,
  poster,
  onEnded,
  autoplay = false,
}: Props) {
  // Determine mode
  const mode: PlayerMode = youtubeId ? 'youtube' : 'local'

  // Refs
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // State
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(autoplay)
  const [volume, setVolume] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showControls, setShowControls] = useState(true)
  const [ytReady, setYtReady] = useState(false)
  const [started, setStarted] = useState(autoplay)

  // ── YouTube: listen for postMessage events from the iframe ──────────────
  useEffect(() => {
    if (mode !== 'youtube') return

    function onMessage(e: MessageEvent) {
      if (
        e.origin !== 'https://www.youtube-nocookie.com' &&
        e.origin !== 'https://www.youtube.com'
      )
        return

      let data: Record<string, unknown>
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
      } catch {
        return
      }

      if (data.event === 'onReady') {
        setYtReady(true)
        setLoading(false)
        if (autoplay) {
          ytCommand(iframeRef.current, 'mute')
          ytCommand(iframeRef.current, 'playVideo')
        }
      }
      if (data.event === 'onStateChange') {
        const s = data.info as number
        if (s === 1) {
          setPlaying(true)
          setStarted(true)
        } // playing
        if (s === 2) setPlaying(false) // paused
        if (s === 0) {
          setPlaying(false)
          onEnded?.()
        } // ended
        if (s === 3) setLoading(true) // buffering
        else setLoading(false)
      }
      if (data.event === 'infoDelivery' && data.info) {
        const info = data.info as Record<string, unknown>
        if (typeof info.currentTime === 'number') setCurrentTime(info.currentTime)
        if (typeof info.duration === 'number' && info.duration > 0)
          setDuration(info.duration)
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [mode, autoplay, onEnded])

  // ── Poll currentTime for YouTube (postMessage doesn't stream it) ─────────
  useEffect(() => {
    if (mode !== 'youtube' || !playing) return
    const id = setInterval(() => {
      ytCommand(iframeRef.current, 'getCurrentTime')
      ytCommand(iframeRef.current, 'getDuration')
    }, 500)
    return () => clearInterval(id)
  }, [mode, playing])

  // ── Local video event wiring ──────────────────────────────────────────────
  useEffect(() => {
    if (mode !== 'local') return
    const v = videoRef.current
    if (!v) return

    const handlers: Partial<Record<keyof HTMLVideoElementEventMap, () => void>> = {
      loadedmetadata: () => {
        setDuration(v.duration)
        setLoading(false)
        if (autoplay) v.play().catch(() => null)
      },
      timeupdate: () => setCurrentTime(v.currentTime),
      play: () => { setPlaying(true); setStarted(true) },
      pause: () => setPlaying(false),
      ended: () => { setPlaying(false); onEnded?.() },
      waiting: () => setLoading(true),
      canplay: () => setLoading(false),
    }

    for (const [ev, fn] of Object.entries(handlers)) {
      v.addEventListener(ev, fn as EventListener)
    }
    return () => {
      for (const [ev, fn] of Object.entries(handlers)) {
        v.removeEventListener(ev, fn as EventListener)
      }
    }
  }, [mode, autoplay, onEnded])

  // ── Auto-hide controls ────────────────────────────────────────────────────
  const resetHideTimer = useCallback(() => {
    setShowControls(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => {
      if (playing) setShowControls(false)
    }, 3000)
  }, [playing])

  useEffect(() => {
    if (!playing) setShowControls(true)
  }, [playing])

  // ── Fullscreen listener ───────────────────────────────────────────────────
  useEffect(() => {
    const onFsChange = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  // ── Actions ───────────────────────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    if (mode === 'youtube') {
      if (!ytReady) return
      playing ? ytCommand(iframeRef.current, 'pauseVideo') : ytCommand(iframeRef.current, 'playVideo')
    } else {
      const v = videoRef.current
      if (!v) return
      playing ? v.pause() : v.play().catch(() => null)
    }
    resetHideTimer()
  }, [mode, playing, ytReady, resetHideTimer])

  const toggleMute = useCallback(() => {
    if (mode === 'youtube') {
      muted
        ? ytCommand(iframeRef.current, 'unMute')
        : ytCommand(iframeRef.current, 'mute')
    } else {
      if (videoRef.current) videoRef.current.muted = !muted
    }
    setMuted(m => !m)
  }, [mode, muted])

  const seek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const bar = progressRef.current
      if (!bar || !duration) return
      const rect = bar.getBoundingClientRect()
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
      const target = pct * duration
      if (mode === 'youtube') {
        ytCommand(iframeRef.current, 'seekTo', [target, true])
        setCurrentTime(target)
      } else {
        if (videoRef.current) videoRef.current.currentTime = target
      }
    },
    [mode, duration],
  )

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => null)
    } else {
      document.exitFullscreen().catch(() => null)
    }
  }, [])

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0

  // ── Build YouTube embed URL ────────────────────────────────────────────────
  const ytSrc = youtubeId
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}?` +
      new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        controls: '0',
        rel: '0',
        modestbranding: '1',
        showinfo: '0',
        iv_load_policy: '3',
        disablekb: '1',
        fs: '0',
        enablejsapi: '1',
        playsinline: '1',
        origin: typeof window !== 'undefined' ? window.location.origin : 'https://www.inglizi.com',
      }).toString()
    : ''

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#151313] shadow-2xl shadow-black/50 group select-none"
      dir="ltr"
      onMouseMove={resetHideTimer}
      onMouseLeave={() => playing && setShowControls(false)}
    >
      {/* ── Media layer ───────────────────────────────────────────────── */}
      {mode === 'youtube' ? (
        <>
          <iframe
            ref={iframeRef}
            src={ytSrc}
            title="video"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
            allow="autoplay; encrypted-media; fullscreen"
          />

          {/* Transparent click-capture overlay (blocks YouTube's own click handlers) */}
          <div
            className="absolute inset-0 z-10 cursor-pointer"
            onClick={togglePlay}
          />

          {/* Brand watermark — covers the YouTube logo (top-left) */}
          <div
            className="absolute top-0 left-0 z-20 flex items-center gap-1.5 px-3 py-2 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom right, #151313, transparent)' }}
          >
            <span className="font-black text-sm tracking-tight" style={{ color: '#FCCC42', fontFamily: 'Tajawal, sans-serif' }}>
              إنجليزي.كوم
            </span>
          </div>
        </>
      ) : (
        <video
          ref={videoRef}
          src={videoUrl}
          poster={poster}
          className="absolute inset-0 w-full h-full object-contain cursor-pointer"
          playsInline
          muted={muted}
          onClick={togglePlay}
        />
      )}

      {/* ── Big play button (before first play) ────────────────────────── */}
      {!started && (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center cursor-pointer"
          onClick={togglePlay}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-200 hover:scale-110 active:scale-95"
            style={{ background: '#FCCC42' }}
          >
            <Play className="w-9 h-9 fill-current text-[#151313] mr-[-3px]" />
          </div>
        </div>
      )}

      {/* ── Loading spinner ─────────────────────────────────────────────── */}
      {loading && started && (
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
          <Loader2 className="w-10 h-10 text-white/60 animate-spin" />
        </div>
      )}

      {/* ── Controls bar ────────────────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-30 transition-all duration-300"
        style={{ opacity: showControls || !playing ? 1 : 0, pointerEvents: showControls || !playing ? 'auto' : 'none' }}
      >
        {/* Gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

        <div className="relative px-4 pb-4 pt-10 space-y-2">
          {/* Progress bar */}
          <div
            ref={progressRef}
            className="relative h-1.5 rounded-full cursor-pointer group/bar"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            onClick={seek}
          >
            {/* Buffered / filled */}
            <div
              className="absolute top-0 left-0 h-full rounded-full transition-all duration-100"
              style={{ width: `${pct}%`, background: '#FCCC42' }}
            />
            {/* Thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full shadow-lg opacity-0 group-hover/bar:opacity-100 transition-opacity duration-150"
              style={{ left: `${pct}%`, transform: 'translate(-50%, -50%)', background: '#FCCC42' }}
            />
          </div>

          {/* Buttons row */}
          <div className="flex items-center gap-3">
            {/* Play / Pause */}
            <button
              onClick={togglePlay}
              className="text-white hover:text-[#FCCC42] transition-colors duration-150"
              aria-label={playing ? 'إيقاف' : 'تشغيل'}
            >
              {playing ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current" />
              )}
            </button>

            {/* Volume */}
            <button
              onClick={toggleMute}
              className="text-white hover:text-[#FCCC42] transition-colors duration-150"
              aria-label={muted ? 'تفعيل الصوت' : 'كتم الصوت'}
            >
              {muted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>

            {/* Time */}
            <span className="text-white/70 text-xs font-mono tabular-nums">
              {fmtTime(currentTime)}
              {duration > 0 && <span className="text-white/40"> / {fmtTime(duration)}</span>}
            </span>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-[#FCCC42] transition-colors duration-150"
              aria-label={fullscreen ? 'الخروج من ملء الشاشة' : 'ملء الشاشة'}
            >
              {fullscreen ? (
                <Minimize className="w-5 h-5" />
              ) : (
                <Maximize className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
