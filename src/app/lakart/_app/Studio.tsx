'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Circle, Download, Minimize, Minus, PenLine, Plus, Square, X } from 'lucide-react'

/**
 * Studio mode of the interactive lessons: full screen shows only the cards, so a lesson can be recorded cleanly.
 * One slim toolbar floats at the bottom and fades out while the mouse rests; it holds the section arrows, a zoom to
 * focus on words, a text board to write while explaining, and a built-in recorder (screen of this tab + microphone).
 * The text board offers only the book's two fonts (Bricolage Grotesque for English, Noto Kufi Arabic for Arabic).
 */

const FONTS = [
  { id: 'en', label: 'English', css: "'Bricolage Grotesque', sans-serif" },
  { id: 'ar', label: 'عربي', css: "'Noto Kufi Arabic', sans-serif" },
]
const COLOURS = ['#0E1240', '#A3262A', '#F2B300', '#FFFFFF', '#1C7C54']
const SIZES = [22, 32, 46, 64, 90]

export function Studio({ zoom, setZoom, onPrev, onNext, prevLabel, nextLabel, onExit }: {
  zoom: number; setZoom: (z: number) => void
  onPrev: (() => void) | null; onNext: (() => void) | null; prevLabel?: string; nextLabel?: string; onExit: () => void
}) {
  const [show, setShow] = useState(true)
  const [board, setBoard] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>()
  const wake = () => { setShow(true); clearTimeout(timer.current); timer.current = setTimeout(() => setShow(false), 3500) }
  useEffect(() => {
    wake()
    window.addEventListener('mousemove', wake)
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.isContentEditable || /INPUT|TEXTAREA/.test(t.tagName)) return
      if (e.key === 'ArrowRight') onNext?.()
      else if (e.key === 'ArrowLeft') onPrev?.()
      else if (e.key === '+' || e.key === '=') setZoom(Math.min(2.2, +(zoom + 0.1).toFixed(2)))
      else if (e.key === '-') setZoom(Math.max(0.6, +(zoom - 0.1).toFixed(2)))
      else if (e.key === '0') setZoom(1)
      else if (e.key.toLowerCase() === 't') setBoard(b => !b)
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('mousemove', wake); window.removeEventListener('keydown', key); clearTimeout(timer.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, onNext, onPrev])

  const rec = useRecorder()
  const btn = 'flex h-9 min-w-9 items-center justify-center gap-1 rounded-full px-2 text-[12px] font-extrabold text-white hover:bg-white/15'

  return (
    <>
      {board && <TextBoard onClose={() => setBoard(false)} />}
      <div className="fixed inset-x-0 bottom-3 z-[60] flex justify-center transition-opacity duration-500" style={{ opacity: show ? 1 : 0, pointerEvents: show ? 'auto' : 'none' }} dir="ltr">
        <div className="flex items-center gap-1 rounded-full bg-[#0E1240]/92 px-2 py-1.5 shadow-xl backdrop-blur">
          <button className={btn} disabled={!onPrev} onClick={() => onPrev?.()} title={prevLabel}><ArrowLeft size={16} /></button>
          <button className={btn} disabled={!onNext} onClick={() => onNext?.()} title={nextLabel}><ArrowRight size={16} /></button>
          <span className="mx-1 h-5 w-px bg-white/25" />
          <button className={btn} onClick={() => setZoom(Math.max(0.6, +(zoom - 0.1).toFixed(2)))} title="Zoom out ( - )"><Minus size={15} /></button>
          <button className={btn} onClick={() => setZoom(1)} title="Reset ( 0 )">{Math.round(zoom * 100)}%</button>
          <button className={btn} onClick={() => setZoom(Math.min(2.2, +(zoom + 0.1).toFixed(2)))} title="Zoom in ( + )"><Plus size={15} /></button>
          <span className="mx-1 h-5 w-px bg-white/25" />
          <button className={btn} style={board ? { background: '#F2B300', color: '#0E1240' } : undefined} onClick={() => setBoard(!board)} title="Text board ( T )"><PenLine size={15} /> Text</button>
          <span className="mx-1 h-5 w-px bg-white/25" />
          {rec.state === 'idle' && <button className={btn} onClick={rec.start} title="Record this tab and your microphone"><Circle size={14} fill="#E5484D" color="#E5484D" /> Rec</button>}
          {rec.state === 'recording' && <button className={btn} onClick={rec.stop}><Square size={13} fill="#E5484D" color="#E5484D" /> <span className="tabular-nums">{rec.time}</span> Stop</button>}
          {rec.saved && <span className="px-2 text-[12px] font-bold text-[#F2B300]">Saved to Downloads ✔</span>}
          {rec.url && <a className={btn} href={rec.url} download={`lakaart-lesson-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.webm`}><Download size={15} /> Save</a>}
          <span className="mx-1 h-5 w-px bg-white/25" />
          <button className={btn} onClick={onExit} title="Exit full screen"><Minimize size={15} /></button>
        </div>
      </div>
      {rec.state === 'recording' && <span className="pointer-events-none fixed right-3 top-3 z-[60] h-3 w-3 animate-pulse rounded-full bg-[#E5484D] opacity-70" />}
    </>
  )
}

/** Screen of this tab + microphone to a .webm the teacher saves. Nothing leaves the device. */
function useRecorder() {
  const [state, setState] = useState<'idle' | 'recording'>('idle')
  const [url, setUrl] = useState('')
  const [sec, setSec] = useState(0)
  const [saved, setSaved] = useState(false)
  const mr = useRef<MediaRecorder | null>(null)
  const streams = useRef<MediaStream[]>([])
  useEffect(() => {
    if (state !== 'recording') return
    const t = setInterval(() => setSec(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [state])
  const start = async () => {
    try {
      const screen = await (navigator.mediaDevices as MediaDevices & { getDisplayMedia: (o: object) => Promise<MediaStream> })
        .getDisplayMedia({ video: { frameRate: 30 }, audio: true, preferCurrentTab: true })
      let mic: MediaStream | null = null
      try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }) } catch {}
      // mix tab audio and the microphone
      const ctx = new AudioContext(), dest = ctx.createMediaStreamDestination()
      for (const s of [screen, mic]) if (s && s.getAudioTracks().length) ctx.createMediaStreamSource(new MediaStream(s.getAudioTracks())).connect(dest)
      const out = new MediaStream([...screen.getVideoTracks(), ...dest.stream.getAudioTracks()])
      streams.current = [screen, ...(mic ? [mic] : [])]
      const chunks: Blob[] = []
      const r = new MediaRecorder(out, { mimeType: 'video/webm;codecs=vp9,opus', videoBitsPerSecond: 6_000_000 })
      r.ondataavailable = e => e.data.size && chunks.push(e.data)
      r.onstop = () => { const u = URL.createObjectURL(new Blob(chunks, { type: 'video/webm' })); setUrl(u); setSaved(true)
        const a = document.createElement('a'); a.href = u; a.download = `lakaart-lesson-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.webm`; document.body.appendChild(a); a.click(); a.remove(); streams.current.forEach(s => s.getTracks().forEach(t => t.stop())); ctx.close(); setState('idle') }
      screen.getVideoTracks()[0].onended = () => r.state !== 'inactive' && r.stop()
      if (url) URL.revokeObjectURL(url)
      setUrl(''); setSaved(false); setSec(0); r.start(1000); mr.current = r; setState('recording')
    } catch { setState('idle') }
  }
  const stop = () => mr.current?.state !== 'inactive' && mr.current?.stop()
  return { saved, state, url, start, stop, time: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}` }
}

/** A movable writing surface: the teacher types over the lesson while explaining. Two fonts, a size and a colour. */
function TextBoard({ onClose }: { onClose: () => void }) {
  const [font, setFont] = useState(FONTS[0])
  const [size, setSize] = useState(SIZES[1])
  const [colour, setColour] = useState(COLOURS[0])
  const [bg, setBg] = useState(true)
  const [pos, setPos] = useState({ x: 120, y: 120 })
  const [box, setBox] = useState<'S' | 'M' | 'L' | 'F'>('M')
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const ed = useRef<HTMLDivElement>(null)
  useEffect(() => { ed.current?.focus() }, [])
  return (
    <div className="fixed z-[55] shadow-2xl" style={{ left: box === 'F' ? 16 : pos.x, top: box === 'F' ? 16 : pos.y, width: box === 'F' ? 'calc(100vw - 32px)' : { S: 'min(340px,90vw)', M: 'min(600px,90vw)', L: 'min(980px,94vw)' }[box] }} dir="ltr"
      onPointerMove={e => drag.current && setPos({ x: e.clientX - drag.current.dx, y: e.clientY - drag.current.dy })}
      onPointerUp={() => { drag.current = null }}>
      <div className="flex cursor-move items-center gap-1.5 rounded-t-xl bg-[#0E1240] px-2 py-1.5 text-white" onPointerDown={e => { drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }; (e.currentTarget.parentElement as HTMLElement).setPointerCapture(e.pointerId) }}>
        {FONTS.map(f => <button key={f.id} onPointerDown={e => e.stopPropagation()} onClick={() => setFont(f)} className="rounded-full px-2.5 py-0.5 text-[12px] font-extrabold" style={{ fontFamily: f.css, background: font.id === f.id ? '#F2B300' : 'transparent', color: font.id === f.id ? '#0E1240' : '#fff' }}>{f.label}</button>)}
        <span className="mx-1 h-4 w-px bg-white/30" />
        {(['S', 'M', 'L', 'F'] as const).map(b => <button key={b} title={{ S: 'Small box', M: 'Medium box', L: 'Large box', F: 'Whole screen' }[b]} onPointerDown={e => e.stopPropagation()} onClick={() => setBox(b)} className="rounded border px-1.5 text-[11px] font-extrabold" style={{ borderColor: '#ffffff66', background: box === b ? '#fff' : 'transparent', color: box === b ? '#0E1240' : '#fff' }}>{b === 'F' ? '⛶' : b}</button>)}
        <span className="mx-1 h-4 w-px bg-white/30" />
        {SIZES.map(s => <button key={s} onPointerDown={e => e.stopPropagation()} onClick={() => setSize(s)} className="rounded px-1.5 text-[12px] font-extrabold" style={{ background: size === s ? '#F2B300' : 'transparent', color: size === s ? '#0E1240' : '#fff' }}>{s}</button>)}
        <span className="mx-1 h-4 w-px bg-white/30" />
        {COLOURS.map(c => <button key={c} onPointerDown={e => e.stopPropagation()} onClick={() => setColour(c)} className="h-5 w-5 rounded-full border-2" style={{ background: c, borderColor: colour === c ? '#F2B300' : '#ffffff66' }} />)}
        <button onPointerDown={e => e.stopPropagation()} onClick={() => setBg(!bg)} className="ml-1 rounded px-1.5 text-[11px] font-bold text-white/80 hover:bg-white/15">{bg ? 'Clear bg' : 'Paper'}</button>
        <button onPointerDown={e => e.stopPropagation()} onClick={onClose} className="ml-auto rounded p-1 hover:bg-white/15"><X size={14} /></button>
      </div>
      <div ref={ed} contentEditable suppressContentEditableWarning dir="auto" spellCheck={false}
        className="overflow-auto rounded-b-xl p-4 outline-none"
        style={{ resize: 'both', minHeight: { S: 90, M: 160, L: 300, F: 'calc(100vh - 90px)' }[box], maxHeight: box === 'F' ? undefined : '80vh', fontFamily: font.css, fontSize: size, color: colour, lineHeight: 1.5, fontWeight: 700, background: bg ? 'rgba(251,246,236,0.96)' : 'transparent', textShadow: !bg && colour === '#FFFFFF' ? '0 1px 6px #000a' : undefined }} />
    </div>
  )
}
