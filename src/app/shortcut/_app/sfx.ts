'use client'

/* Small synthesized sounds (no files): a bright two-note chime for right, a low buzz for wrong, a rising arpeggio
   for passing a test. They give every answer an instant, physical reply, which is most of what makes a lesson feel
   like a game. */

let ctx: AudioContext | null = null
function tone(freq: number, at: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  try {
    ctx = ctx ?? new (window.AudioContext || (window as any).webkitAudioContext)()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = type; o.frequency.value = freq
    g.gain.setValueAtTime(0, ctx.currentTime + at)
    g.gain.linearRampToValueAtTime(vol, ctx.currentTime + at + 0.015)
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur)
    o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + dur + 0.05)
  } catch {}
}
export const sfx = {
  ok: () => { tone(660, 0, 0.18); tone(990, 0.09, 0.26) },
  bad: () => { tone(180, 0, 0.28, 'sawtooth', 0.07) },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.34)) },
  tap: () => tone(440, 0, 0.06, 'triangle', 0.06),
}
