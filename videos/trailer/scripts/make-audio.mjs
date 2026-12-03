/**
 * Synthesizes the trailer's sound kit and music bed as 16-bit WAVs in public/.
 *
 * Everything is generated from oscillators and seeded noise, so there is no
 * licensing question and every run produces byte-identical files. The music
 * is 120 BPM (15 frames per beat at 30 fps) with its grid offset by half a
 * second, so the drum drop lands exactly on the logo stamp at 4.5 s and the
 * last hit on "بدا اليوم" at 27.5 s.
 *
 *   node scripts/make-audio.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SR = 48000;
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(path.join(root, 'sfx'), { recursive: true });

/* ---------- primitives ---------- */
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));
const expGlide = (a, b, k) => a * Math.pow(b / a, Math.min(1, Math.max(0, k)));

/** State-variable filter; returns { low, band, high } for one sample. */
function svf() {
  let low = 0, band = 0;
  return (x, fc, q = 0.7) => {
    const f = 2 * Math.sin((Math.PI * Math.min(fc, SR / 6)) / SR);
    low += f * band;
    const high = x - low - q * band;
    band += f * high;
    return { low, band, high };
  };
}

function save(name, data, peakDb = -1) {
  let peak = 0;
  for (const v of data) peak = Math.max(peak, Math.abs(v));
  const gain = peak ? Math.pow(10, peakDb / 20) / peak : 1;
  const pcm = Buffer.alloc(44 + data.length * 2);
  pcm.write('RIFF', 0); pcm.writeUInt32LE(36 + data.length * 2, 4); pcm.write('WAVE', 8);
  pcm.write('fmt ', 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34);
  pcm.write('data', 36); pcm.writeUInt32LE(data.length * 2, 40);
  data.forEach((v, i) => pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v * gain)) * 32767), 44 + i * 2));
  writeFileSync(path.join(root, name), pcm);
}

/* ---------- one-shots ---------- */
function whoosh(dur, f0, f1, seed = 1, peakAt = 0.7) {
  const out = buf(dur), r = rng(seed), f = svf();
  for (let i = 0; i < out.length; i++) {
    const k = i / out.length;
    const env = k < peakAt ? Math.pow(k / peakAt, 2) : Math.pow(1 - (k - peakAt) / (1 - peakAt), 1.6);
    out[i] = f(r() * 2 - 1, expGlide(f0, f1, k), 0.6).band * env;
  }
  return out;
}

function pop(f0 = 1000, f1 = 220, dur = 0.16) {
  const out = buf(dur);
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * expGlide(f0, f1, t / 0.09)) / SR;
    out[i] = Math.sin(ph) * Math.exp(-t / 0.045) * Math.min(1, t / 0.002);
  }
  return out;
}

function tick(seed = 3) {
  const out = buf(0.09), r = rng(seed), f = svf();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const n = f(r() * 2 - 1, 4000, 0.5).high * Math.exp(-t / 0.004);
    out[i] = n * 0.6 + Math.sin(2 * Math.PI * 2600 * t) * Math.exp(-t / 0.01) * 0.5 +
      Math.sin(2 * Math.PI * 1250 * t) * Math.exp(-t / 0.03) * 0.3;
  }
  return out;
}

function click(seed = 4) {
  const out = buf(0.06), r = rng(seed);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    out[i] = (r() * 2 - 1) * Math.exp(-t / 0.003) * 0.7 + Math.sin(2 * Math.PI * 1800 * t) * Math.exp(-t / 0.012);
  }
  return out;
}

function bell(freq = 1046, dur = 1.6, gain = 1) {
  const out = buf(dur);
  const partials = [[1, 1, 1.3], [2, 0.4, 0.8], [2.76, 0.3, 0.55], [5.4, 0.12, 0.25]];
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let v = 0;
    for (const [m, a, d] of partials) v += Math.sin(2 * Math.PI * freq * m * t) * a * Math.exp(-t / d);
    out[i] = v * Math.min(1, t / 0.003) * gain;
  }
  return out;
}

function stamp(seed = 5) {
  const out = buf(0.45), r = rng(seed), f = svf();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * expGlide(150, 45, t / 0.12)) / SR;
    const body = Math.sin(ph) * Math.exp(-t / 0.14);
    const slap = f(r() * 2 - 1, 1100, 0.8).low * Math.exp(-t / 0.035) * 1.6;
    out[i] = Math.tanh((body + slap) * 1.6);
  }
  return out;
}

function impact(seed = 6) {
  const out = buf(1.6), r = rng(seed), f = svf();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * expGlide(120, 38, t / 0.3)) / SR;
    const sub = Math.sin(ph) * Math.exp(-t / 0.55);
    const crack = f(r() * 2 - 1, 2500, 0.9).low * Math.exp(-t / 0.06) * 0.8;
    out[i] = Math.tanh((sub * 1.4 + crack) * 1.3);
  }
  return out;
}

function riser(dur = 1.4, seed = 7) {
  const out = buf(dur), r = rng(seed), f = svf();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const k = i / out.length;
    ph += (2 * Math.PI * expGlide(180, 900, k)) / SR;
    const env = Math.pow(k, 2.2) * (k > 0.97 ? (1 - k) / 0.03 : 1);
    out[i] = (f(r() * 2 - 1, expGlide(300, 7000, k), 0.5).band * 0.9 + Math.sin(ph) * 0.25) * env;
  }
  return out;
}

function message() {
  const out = buf(0.7);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const a = Math.sin(2 * Math.PI * 1318.5 * t) * Math.exp(-t / 0.08) * Math.min(1, t / 0.002);
    const t2 = t - 0.09;
    const b = t2 > 0 ? Math.sin(2 * Math.PI * 1760 * t2) * Math.exp(-t2 / 0.22) * Math.min(1, t2 / 0.002) : 0;
    out[i] = a * 0.7 + b;
  }
  return out;
}

function scribble(seed = 8) {
  const out = buf(0.45), r = rng(seed), f = svf();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, k = i / out.length;
    const am = 0.55 + 0.45 * Math.sin(2 * Math.PI * 17 * t);
    out[i] = f(r() * 2 - 1, 3200, 0.9).band * am * Math.sin(Math.PI * k);
  }
  return out;
}

function sparkle(seed = 9) {
  const out = buf(1.0), r = rng(seed);
  for (let n = 0; n < 9; n++) {
    const start = r() * 0.5, freq = 2600 + r() * 3600, amp = 0.4 + r() * 0.6;
    const s0 = Math.floor(start * SR);
    for (let i = s0; i < out.length; i++) {
      const t = (i - s0) / SR;
      out[i] += Math.sin(2 * Math.PI * freq * t) * Math.exp(-t / 0.09) * amp * Math.min(1, t / 0.001);
    }
  }
  return out;
}

/* ---------- music bed ---------- */
function music(total = 30) {
  const out = buf(total), r = rng(42);
  const bpm = 120, beat = 60 / bpm, grid0 = 0.5, drop = 4.5, end = 27.5;
  const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Am – F – C – G, one chord per bar (2 s), bars starting on the grid.
  const chords = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]];
  const roots = [45, 41, 48, 43];

  const add = (startSec, render) => {
    const s0 = Math.max(0, Math.floor(startSec * SR));
    render(s0);
  };

  // Pad: detuned sines with slow swell, one voice per chord tone.
  for (let bar = -1; bar < 15; bar++) {
    const t0 = grid0 + bar * 2;
    const chord = chords[((bar % 4) + 4) % 4];
    const len = t0 + 2.6 > total ? total - Math.max(0, t0) : 2.6;
    add(t0, (s0) => {
      for (let i = s0; i < Math.min(out.length, s0 + len * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / 0.6) * Math.min(1, (len - t) / 0.7);
        let v = 0;
        for (const m of chord) {
          const f = midi(m);
          v += Math.sin(2 * Math.PI * f * 0.997 * t) + Math.sin(2 * Math.PI * f * 1.003 * t) + 0.25 * Math.sin(2 * Math.PI * f * 2 * t);
        }
        out[i] += v * env * 0.05;
      }
    });
  }

  for (let n = 0; ; n++) {
    const t0 = grid0 + n * beat;
    if (t0 >= end) break;
    const inBar = n % 4;
    if (t0 >= drop) {
      // Kick
      add(t0, (s0) => {
        let ph = 0;
        for (let i = s0; i < Math.min(out.length, s0 + 0.3 * SR); i++) {
          const t = (i - s0) / SR;
          ph += (2 * Math.PI * expGlide(150, 48, t / 0.08)) / SR;
          out[i] += Math.sin(ph) * Math.exp(-t / 0.13) * 0.55;
        }
      });
      // Clap on 2 and 4
      if (inBar === 1 || inBar === 3) add(t0, (s0) => {
        const f = svf();
        for (let i = s0; i < Math.min(out.length, s0 + 0.2 * SR); i++) {
          const t = (i - s0) / SR;
          out[i] += f(r() * 2 - 1, 1600, 0.8).band * Math.exp(-t / 0.06) * 0.35;
        }
      });
      // Off-beat hat
      add(t0 + beat / 2, (s0) => {
        const f = svf();
        for (let i = s0; i < Math.min(out.length, s0 + 0.05 * SR); i++) {
          const t = (i - s0) / SR;
          out[i] += f(r() * 2 - 1, 8000, 0.6).high * Math.exp(-t / 0.012) * 0.12;
        }
      });
      // Bass: root on 1 and the "and" of 2
      if (inBar === 0 || inBar === 1) {
        const bar = Math.floor(n / 4);
        const f = midi(roots[bar % 4]);
        const bt = inBar === 0 ? t0 : t0 + beat / 2;
        add(bt, (s0) => {
          for (let i = s0; i < Math.min(out.length, s0 + 0.45 * SR); i++) {
            const t = (i - s0) / SR;
            out[i] += (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t)) * Math.exp(-t / 0.25) * Math.min(1, t / 0.005) * 0.3;
          }
        });
      }
    }
  }
  // Soft tail fade
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    if (t > total - 1.5) out[i] *= Math.max(0, (total - t) / 1.5);
  }
  return out;
}

save('sfx/whoosh.wav', whoosh(0.45, 500, 5000, 11));
save('sfx/whoosh-low.wav', whoosh(0.5, 2500, 300, 12, 0.5));
save('sfx/swipe.wav', whoosh(0.2, 3000, 700, 13, 0.4), -4);
save('sfx/send.wav', whoosh(0.25, 700, 6000, 14, 0.8), -3);
save('sfx/pop.wav', pop());
save('sfx/pop-high.wav', pop(1600, 500), -2);
save('sfx/tick.wav', tick(), -3);
save('sfx/click.wav', click(), -3);
save('sfx/ding.wav', bell(1046, 1.6), -3);
save('sfx/ding-low.wav', bell(784, 1.8), -3);
save('sfx/stamp.wav', stamp());
save('sfx/impact.wav', impact());
save('sfx/riser.wav', riser(1.4));
save('sfx/message.wav', message(), -3);
save('sfx/scribble.wav', scribble(), -4);
save('sfx/sparkle.wav', sparkle(), -4);
save('music.wav', music(30), -3);
console.log('audio written to', root);
