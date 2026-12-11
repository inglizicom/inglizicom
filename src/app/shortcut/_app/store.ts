'use client'

/* Everything the student does in English Shortcut, kept on this device (`shortcut.v1`): per day, what was listened
   to, the best score of each sentence spoken, the best score of each game, and when the day was finished. The
   dashboard is computed from this alone, so it works offline and needs no account while we test the water. Each
   finished action is also appended to `log` (last 400) for the streak and the activity chart. A small snapshot of
   it (no recordings) is also sent to the academy (/api/shortcut/progress, migration 075): on opening, and a few
   seconds after each action, so staff can follow the challenge in the CRM. */

import { useCallback, useEffect, useState } from 'react'
import { DAYS, TOTAL } from '@/data/shortcut/days'

export type GameId = 'hear' | 'order' | 'pairs' | 'missing'
export const GAMES: { id: GameId; ar: string; en: string }[] = [
  { id: 'hear', ar: 'اسمع واختر', en: 'Hear & pick' },
  { id: 'order', ar: 'رتّب الجملة', en: 'Word order' },
  { id: 'pairs', ar: 'طابق الأزواج', en: 'Match pairs' },
  { id: 'missing', ar: 'الكلمة الناقصة', en: 'Missing word' },
]

export interface VideoMeta { secs: number; words: number; at: number }
export interface DayStat {
  heard: number[]                     // sentence indexes played in the Expressions step
  said: Record<number, number>        // sentence index → best speaking score, 0–100
  words: number[]                     // word cards seen
  talk?: VideoMeta                    // the conversation video
  speech?: VideoMeta                  // the speech video (20 s on day 1 … 60 s on day 30)
  games: Partial<Record<GameId, number>>
  vtest?: number                      // best score of the automatic word test, 0–100
  talkListens?: number                // full plays of the conversation before the fill-in
  cloze?: number                      // best score of the fill-in conversation
  speechListens?: number              // full plays of the written speech
  hint?: boolean                      // the speech was filmed with the full text showing
  written?: { at: number; n: number } // the handwritten page(s) of the conversation and speech, sent (n pictures)
  doneAt?: string
}
export interface LogEntry { t: number; day: number; kind: 'listen' | 'speak' | 'game' | 'word' | 'video'; score: number }
export interface Store { days: Record<number, DayStat>; log: LogEntry[]; startedAt: number }

const KEY = 'shortcut.v1'
const empty = (): Store => ({ days: {}, log: [], startedAt: Date.now() })
const blank = (): DayStat => ({ heard: [], said: {}, words: [], games: {} })

function read(): Store {
  try { return { ...empty(), ...(JSON.parse(localStorage.getItem(KEY) || 'null') ?? {}) } } catch { return empty() }
}

/** Pass marks. The camera opens only after the word test, the expression tests and the conversation fill-in are passed. */
export const PASS = { vtest: 75, hear: 80, other: 60, cloze: 70, talkListens: 2, speechListens: 1 }

/** The ten phases of a day, in order; each opens when the one before it is done. The last, `write` (2026-12-11), is the
    picture of the conversation and speech written by hand; days finished before it existed (`doneAt`) count it done. */
export const PHASES = ['words', 'vtest', 'expr', 'etest', 'talkListen', 'cloze', 'talkRec', 'speechListen', 'speechRec', 'write'] as const
export type Phase = typeof PHASES[number]

export const phaseDone = (d: DayStat | undefined): Record<Phase, boolean> => {
  const g = d?.games ?? {}
  const etest = (g.hear ?? 0) >= PASS.hear && g.order !== undefined && g.missing !== undefined && ((g.order ?? 0) + (g.missing ?? 0)) / 2 >= PASS.other
  return {
    words: (d?.words?.length ?? 0) >= 8,
    vtest: (d?.vtest ?? 0) >= PASS.vtest,
    expr: (d?.heard.length ?? 0) >= 5, // days now have 5 to 7 sentences; 5 stays the bar so a day finished earlier stays finished
    etest,
    talkListen: (d?.talkListens ?? 0) >= PASS.talkListens,
    cloze: (d?.cloze ?? 0) >= PASS.cloze,
    talkRec: !!d?.talk,
    speechListen: (d?.speechListens ?? 0) >= PASS.speechListens,
    speechRec: !!d?.speech,
    write: !!d?.written || !!d?.doneAt,
  }
}
/** The four chapters (shown on the dashboard and the map). */
export const stepsDone = (d: DayStat | undefined) => {
  const p = phaseDone(d)
  return { words: p.words && p.vtest, expr: p.expr && p.etest, talk: p.talkListen && p.cloze && p.talkRec, speech: p.speechListen && p.speechRec }
}
export const isDayDone = (d: DayStat | undefined) => Object.values(phaseDone(d)).every(Boolean)

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0)
export const speakAvg = (d?: DayStat) => avg(Object.values(d?.said ?? {}))
export const gameAvg = (d?: DayStat) => avg(Object.values(d?.games ?? {}) as number[])
/** 0–3 stars from the day's average of speaking and games. */
export const starsOf = (d?: DayStat) => {
  if (!isDayDone(d)) return 0
  const a = avg([speakAvg(d), gameAvg(d), d?.vtest ?? 0, d?.cloze ?? 0].filter(Boolean))
  return a >= 85 ? 3 : a >= 65 ? 2 : 1
}

/* ── Sent to the academy ── */
function snapshot(s: Store) {
  const days: Record<number, object> = {}
  for (const [k, d] of Object.entries(s.days)) {
    const p = phaseDone(d)
    days[+k] = { done: isDayDone(d), stars: starsOf(d), phases: Object.values(p).filter(Boolean).length, vtest: d.vtest, cloze: d.cloze, speak: speakAvg(d) || undefined, talk: !!d.talk, speech: !!d.speech, write: !!d.written, doneAt: d.doneAt }
  }
  const m = summary(s)
  return { days, summary: { xp: m.xp, level: m.level, streak: m.streak, speakScore: m.speakScore, listenScore: m.listenScore, vocabScore: m.vocabScore, videos: m.videos, secsSpoken: m.secsSpoken, wordsLearned: m.wordsLearned } }
}
let syncTimer: ReturnType<typeof setTimeout> | undefined
function sync(open = false) {
  clearTimeout(syncTimer)
  const send = () => { try { fetch('/api/shortcut/progress', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ open, ...snapshot(read()) }), keepalive: true }).catch(() => {}) } catch {} }
  if (open) send(); else syncTimer = setTimeout(send, 4000)
}

export function useStore() {
  const [store, setStore] = useState<Store>(empty)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setStore(read()); setReady(true)
    try { if (!sessionStorage.getItem('shortcut.opened')) { sessionStorage.setItem('shortcut.opened', '1'); sync(true) } } catch {}
  }, [])

  const update = useCallback((day: number, kind: LogEntry['kind'], score: number, fn: (d: DayStat) => void) => {
    const cur = read()
    const d = cur.days[day] ?? blank()
    fn(d)
    if (isDayDone(d) && !d.doneAt) d.doneAt = new Date().toISOString()
    const next: Store = { ...cur, days: { ...cur.days, [day]: d }, log: [...cur.log, { t: Date.now(), day, kind, score }].slice(-400) }
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
    setStore(next)
    sync()
  }, [])

  const heard = (day: number, i: number) => update(day, 'listen', 100, d => { if (!d.heard.includes(i)) d.heard = [...d.heard, i] })
  const said = (day: number, i: number, score: number) => update(day, 'speak', score, d => { d.said = { ...d.said, [i]: Math.max(score, d.said[i] ?? 0) } })
  const played = (day: number, g: GameId, score: number) => update(day, 'game', score, d => { d.games = { ...d.games, [g]: Math.max(score, d.games[g] ?? 0) } })
  const seen = (day: number, i: number) => update(day, 'word', 100, d => { if (!(d.words ?? []).includes(i)) d.words = [...(d.words ?? []), i] })
  const video = (day: number, kind: 'talk' | 'speech', meta: VideoMeta) => update(day, 'video', meta.secs, d => { d[kind] = meta })
  const vtested = (day: number, score: number) => update(day, 'game', score, d => { d.vtest = Math.max(score, d.vtest ?? 0) })
  const clozed = (day: number, score: number) => update(day, 'game', score, d => { d.cloze = Math.max(score, d.cloze ?? 0) })
  const listened = (day: number, kind: 'talk' | 'speech') => update(day, 'listen', 100, d => { if (kind === 'talk') d.talkListens = (d.talkListens ?? 0) + 1; else d.speechListens = (d.speechListens ?? 0) + 1 })
  const hinted = (day: number) => update(day, 'video', 0, d => { d.hint = true })
  const wrote = (day: number, n: number) => update(day, 'word', 100, d => { d.written = { at: Date.now(), n: (d.written?.n ?? 0) + n } })
  const reset = () => { try { localStorage.removeItem(KEY) } catch {}; setStore(empty()) }

  return { store, ready, heard, said, played, seen, video, vtested, clozed, listened, hinted, wrote, reset }
}

/** The day the student should do now: the first one not finished. */
export const nextDay = (s: Store) => DAYS.find(d => !isDayDone(s.days[d.day]))?.day ?? TOTAL
export const unlockedDay = (s: Store, day: number) => day === 1 || isDayDone(s.days[day - 1])

/** Everything the dashboard shows. */
export function summary(s: Store) {
  const done = DAYS.filter(d => isDayDone(s.days[d.day])).length
  const all = DAYS.map(d => s.days[d.day])
  const spoken = all.flatMap(d => Object.values(d?.said ?? {}))
  const games = all.flatMap(d => Object.values(d?.games ?? {}) as number[])
  const heardN = all.reduce((n, d) => n + (d?.heard.length ?? 0), 0)
  const listenScore = avg(all.map(d => d?.games.hear).filter((x): x is number => x !== undefined))
  const vocabScore = avg(all.map(d => d?.vtest).filter((x): x is number => x !== undefined))
  const clozeScore = avg(all.map(d => d?.cloze).filter((x): x is number => x !== undefined))
  const speakScore = avg(spoken)
  const playScore = avg(all.flatMap(d => (['order', 'pairs', 'missing'] as GameId[]).map(g => d?.games[g])).filter((x): x is number => x !== undefined))
  const stars = all.reduce((n, d) => n + starsOf(d), 0)
  const xp = (all.reduce((n, d) => n + (d?.words?.length ?? 0), 0)) * 3 + all.reduce((n, d) => n + (d?.talk ? 40 : 0) + (d?.speech ? 60 : 0), 0) + heardN * 5 + spoken.reduce((a, b) => a + Math.round(b / 5), 0) + games.reduce((a, b) => a + Math.round(b / 4), 0) + done * 50
  const dayKeys = Array.from(new Set(s.log.map(l => new Date(l.t).toDateString())))
  let streak = 0
  for (let i = 0; i < 400; i++) {
    const k = new Date(Date.now() - i * 864e5).toDateString()
    if (dayKeys.includes(k)) streak++
    else if (i > 0) break
  }
  const week = Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(Date.now() - (6 - i) * 864e5)
    return { label: dt.toLocaleDateString('en', { weekday: 'short' }), n: s.log.filter(l => new Date(l.t).toDateString() === dt.toDateString()).length }
  })
  const talkVideos = all.filter(d => d?.talk).length
  const speechVideos = all.filter(d => d?.speech).length
  const secsSpoken = all.reduce((n, d) => n + (d?.talk?.secs ?? 0) + (d?.speech?.secs ?? 0), 0)
  const wordsLearned = all.reduce((n, d) => n + (d?.words?.length ?? 0), 0)
  const wordsSaid = all.reduce((n, d) => n + (d?.talk?.words ?? 0) + (d?.speech?.words ?? 0), 0)
  return { vocabScore, clozeScore, talkVideos, speechVideos, videos: talkVideos + speechVideos, secsSpoken, wordsLearned, wordsSaid, done, heardN, sentencesSpoken: spoken.length, gamesPlayed: games.length, listenScore, speakScore, playScore, stars, xp, streak, week, level: Math.floor(xp / 250) + 1 }
}
