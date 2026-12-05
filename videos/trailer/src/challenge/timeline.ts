// The video as a list of beats, built from the day's data and the real length of
// every recorded line, so any of the 30 days times itself.
import day from "./day.json";

export const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);

export type Line = { who: string; text: string; audio: { src: string; seconds: number } };
export const DAY = day as {
  day: number; title: string; talk: string; lines: Line[];
  questions: { q: string; ar: string; choices: string[]; answer: number }[];
};

export type Beat = { frames: number; audio?: string; sfx?: { name: string; at: number }[] } & (
  | { kind: "hook" }
  | { kind: "card"; no: number; en: string; ar: string; how: string }
  | { kind: "preview" }
  | { kind: "ears"; who: string }
  | { kind: "quiz"; q: number; reveal: number }
  | { kind: "echo"; line: number }
  | { kind: "yourTurn"; line: number }
  | { kind: "gap"; line: number; word: string; reveal: number }
  | { kind: "roleHear"; line: number }
  | { kind: "roleSay"; line: number; reveal: number }
  | { kind: "finale" }
);

/** Four lines spread over the talk, each with its longest everyday word hidden (never a name). */
export function gaps(): { line: number; word: string }[] {
  const pick = (text: string) => (text.match(/[A-Za-z’']+/g) ?? []).filter((w, i) => i > 0 && w[0] === w[0].toLowerCase() && w.length > 2)
    .sort((a, b) => b.length - a.length)[0];
  const usable = DAY.lines.map((l, line) => ({ line, word: pick(l.text) })).filter((x): x is { line: number; word: string } => !!x.word);
  const n = Math.min(4, usable.length);
  return Array.from({ length: n }, (_, i) => usable[Math.floor((i * usable.length) / n)]);
}

/** The viewer plays the second speaker. */
export const ROLE = DAY.lines.find(l => l.who !== DAY.lines[0].who)!.who;
export const POINTS = () => DAY.questions.length + gaps().length;

const ding = (at: number) => ({ name: "ding", at });
const ticks = (from: number, to: number) => Array.from({ length: Math.floor((to - from) / FPS) }, (_, i) => ({ name: "tick", at: from + i * FPS }));

export function beats(): Beat[] {
  const out: Beat[] = [{ kind: "hook", frames: sec(5), sfx: [{ name: "impact", at: 0 }] }];
  const card = (no: number, en: string, ar: string, how: string) =>
    out.push({ kind: "card", no, en, ar, how, frames: sec(3.5), sfx: [{ name: "whoosh", at: 0 }] });

  card(1, "Ears only", "بأذنيك فقط", "لا يوجد نص. اقرأ الأسئلة ثم استمع.");
  out.push({ kind: "preview", frames: sec(8) });
  for (const l of DAY.lines) out.push({ kind: "ears", who: l.who, audio: l.audio.src, frames: sec(l.audio.seconds + 0.25) });
  DAY.questions.forEach((_, q) => {
    const reveal = sec(5);
    out.push({ kind: "quiz", q, reveal, frames: reveal + sec(2.5), sfx: [...ticks(sec(2), reveal), ding(reveal)] });
  });

  card(2, "Echo", "ردّد بعدي", "اسمع الجملة ثم قلها بصوت عال، مثلها تماما.");
  DAY.lines.forEach((l, line) => {
    out.push({ kind: "echo", line, audio: l.audio.src, frames: sec(l.audio.seconds + 0.2) });
    out.push({ kind: "yourTurn", line, frames: sec(l.audio.seconds * 1.15 + 0.6), sfx: [{ name: "pop", at: 0 }] });
  });

  card(3, "Catch the word", "اصطد الكلمة", "كلمة واحدة مخفية. اسمع وقلها قبل أن تظهر.");
  for (const g of gaps()) {
    const l = DAY.lines[g.line];
    const reveal = sec(l.audio.seconds + 3);
    out.push({ kind: "gap", line: g.line, word: g.word, reveal, audio: l.audio.src, frames: reveal + sec(2), sfx: [...ticks(sec(l.audio.seconds), reveal), ding(reveal)] });
  }

  card(4, `You are ${ROLE}`, "أنت الآن في المحادثة", `عندما يأتي دور ${ROLE} تكلّم أنت. الحرف الأول يساعدك.`);
  DAY.lines.forEach((l, line) => {
    if (l.who !== ROLE) {
      out.push({ kind: "roleHear", line, audio: l.audio.src, frames: sec(l.audio.seconds + 0.2) });
    } else {
      const reveal = sec(l.audio.seconds + 2.2);
      out.push({ kind: "roleSay", line, reveal, frames: reveal + sec(l.audio.seconds + 0.5), sfx: [{ name: "pop-high", at: 0 }, ding(reveal - 4)] });
    }
  });

  out.push({ kind: "finale", frames: sec(14), sfx: [{ name: "sparkle", at: 0 }] });
  return out;
}

export const duration = () => beats().reduce((s, b) => s + b.frames, 0);
