/**
 * The Inglizi.com look, restated for video.
 *
 * Same palette as the marketing site (src/components/site/kit.tsx): a deep
 * navy ground, brand blue glows and one amber-gold accent for the thing that
 * matters. Tajawal carries both scripts, as on the site. Every reel imports
 * from here so the feed reads as one brand.
 */
import { loadFont } from '@remotion/google-fonts/Tajawal'

export const { fontFamily } = loadFont('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['arabic', 'latin'],
})

export const C = {
  navy: '#0B1B4D',
  navyDeep: '#071233',
  blue: '#2563EB',
  blueDark: '#1D4ED8',
  blueSoft: '#DBEAFE',
  blueText: '#BFDBFE',
  gold: '#FBBF24',
  goldLight: '#FDE68A',
  goldDeep: '#F59E0B',
  white: '#FFFFFF',
  ink: '#0F172A',
  slate: '#64748B',
  line: '#E2E8F0',
  green: '#22C55E',
  whatsapp: '#25D366',
}

/** Vertical 9:16 for Instagram Reels, TikTok and YouTube Shorts. */
export const REEL = { width: 1080, height: 1920, fps: 30 }

/**
 * Keep text and faces out of the zones the apps cover: the top bar, the
 * caption and buttons at the bottom, and the action column on the side.
 */
export const SAFE = { top: 250, bottom: 400, x: 90 }

export const goldText = {
  backgroundImage: `linear-gradient(to left, ${C.goldLight}, #FCD34D, ${C.gold})`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
} as const

export const goldFill = `linear-gradient(to bottom, #FCD34D, ${C.gold})`
export const navyFill = `linear-gradient(135deg, ${C.blueDark}, ${C.navy})`
export const cardShadow = '0 50px 90px -30px rgba(0,0,0,0.6)'
