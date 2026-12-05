const twColors = require('tailwindcss/colors')
const plugin = require('tailwindcss/plugin')

/*
 * Themable palettes. The CRM (/sales, /admin) was written against many of
 * Tailwind's colour families — forty-odd screens of them. Instead of rewriting
 * every class, those families read from CSS variables: on :root they hold
 * Tailwind's own values, so the public site and the other spaces render exactly
 * as before; inside `.crm-theme` they are restated as the brand the books and
 * the student space use: navy, saffron and red on paper, with green kept for
 * paid and done. Hover, opacity (`/80`), ring, divide and gradient variants all
 * follow. `.crm-raw` puts the original values back for a subtree (the lesson
 * presenter, the printed books).
 *
 * `.site-theme` does the same for the public site, and also repaints `brand`
 * and `slate`, which only it themes.
 */
const NEUTRALS = ['zinc', 'gray', 'stone', 'neutral', 'yellow']
/** Families repainted for the CRM's chrome; the printed sheets keep Tailwind's own. */
const ACCENTS = ['blue', 'indigo', 'violet', 'purple', 'sky', 'cyan', 'fuchsia', 'amber', 'orange', 'red', 'rose', 'pink', 'green', 'emerald', 'teal']
const THEMED = [...NEUTRALS, ...ACCENTS]
const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']
const rgb = hex => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}
const varColor = name => `rgb(var(--c-${name}) / <alpha-value>)`
const themedScale = p => Object.fromEntries(SHADES.map(s => [s, varColor(`${p}-${s}`)]))

const scale = hexes => Object.fromEntries(SHADES.map((s, i) => [s, hexes.split(' ')[i]]))
/** Warm paper greys that turn navy at the dark end. */
const CRM_NEUTRAL = scale('#FAF7F1 #F5EEE3 #E2DACB #CFC5B2 #8E8FA6 #65688A #4F5373 #343862 #1A1E55 #0F1240 #080A24')
const NAVY = scale('#EEF0F8 #DFE2F0 #C3C8E2 #9AA1CB #6B73AD #3D4585 #1A1E55 #141848 #0F1240 #0F1240 #080A24')
const SAFFRON = scale('#FEF8E6 #FDF1CC #FBE499 #F8D35C #F2B705 #E0A800 #B78900 #8A6400 #6E5000 #523B00 #332500')
const RED = scale('#FBEEEC #F6DAD8 #EDB7B4 #DF8B88 #C6585B #B23A3E #A3262A #7F1D21 #66181B #4D1214 #2E0A0C')
const GREEN = scale('#EAF6F1 #D3ECE2 #A9D9C7 #74BFA4 #3C9C7B #1E8564 #0E6B4E #0B573F #094531 #073625 #041F15')
const FAMILY = {
  yellow: SAFFRON, amber: SAFFRON, orange: SAFFRON,
  blue: NAVY, indigo: NAVY, violet: NAVY, purple: NAVY, sky: NAVY, cyan: NAVY, fuchsia: NAVY,
  red: RED, rose: RED, pink: RED,
  green: GREEN, emerald: GREEN, teal: GREEN,
}

const vars = map => Object.fromEntries(Object.entries(map).map(([k, v]) => [`--c-${k}`, rgb(v)]))
const defaults = {}
for (const p of THEMED) for (const s of SHADES) defaults[`${p}-${s}`] = twColors[p][s]
defaults.black = '#000000'
const crm = {}
for (const p of THEMED) for (const s of SHADES) crm[`${p}-${s}`] = (FAMILY[p] ?? CRM_NEUTRAL)[s]
crm.black = '#0F1240'
const printed = {}
for (const p of ACCENTS) for (const s of SHADES) printed[`${p}-${s}`] = twColors[p][s]

const BRAND = scale('#eff6ff #dbeafe #bfdbfe #93c5fd #60a5fa #3b82f6 #2563eb #1d4ed8 #1e40af #1e3a8a #0f2157')
/** Warm paper greys with navy ink, for the public site. */
const SITE_NEUTRAL = scale('#FBF6EC #F5EFE3 #E6E1D7 #D9D2C3 #8F90A4 #6B7289 #5B6474 #454B6B #1A1E55 #0E1240 #0E1240')
const site = { black: '#0E1240' }
for (const s of SHADES) {
  defaults[`brand-${s}`] = BRAND[s]
  defaults[`slate-${s}`] = twColors.slate[s]
  for (const p of THEMED) site[`${p}-${s}`] = (FAMILY[p] ?? SITE_NEUTRAL)[s]
  site[`brand-${s}`] = NAVY[s]
  site[`slate-${s}`] = SITE_NEUTRAL[s]
}

const themePlugin = plugin(({ addBase }) => {
  addBase({
    ':root, .crm-raw': vars(defaults),
    '.crm-theme': vars(crm),
    '.site-theme': vars(site),
    '.crm-theme .print-sheet': vars(printed),
  })
})

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
        arabic: ['Tajawal', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        // Teacher space. Inter leads for Latin and numerals — it has no Arabic
        // coverage, so IBM Plex Sans Arabic sits behind it and picks up every
        // Arabic glyph. One stack, both scripts, no fallback surprises.
        plex: ['Inter', '"IBM Plex Sans Arabic"', 'Tajawal', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        ui: ['"DM Sans"', 'system-ui', 'sans-serif'],
        // Teacher space, warm-paper era. Outfit is geometric and carries the
        // headings and every numeral; Tajawal — a humanist Arabic face that
        // suits paper better than Plex's screen geometry — takes the Arabic.
        paper: ['Outfit', 'Tajawal', 'sans-serif'],
      },
      colors: {
        ...Object.fromEntries([...THEMED, 'slate'].map(p => [p, themedScale(p)])),
        black: varColor('black'),
        // Teacher space palette — warm paper. The space is a workbook, not a
        // control panel: an off-white ground, white sheets, ink-brown text,
        // and one accent per domain stated at a weight that reads on white.
        paper: {
          bg:    '#F6F4EF',   // the desk
          card:  '#FFFFFF',   // the sheet
          line:  '#E7E2D8',   // a ruled hairline, never a grey box
          text:  '#1C1917',   // ink
          muted: '#78716C',   // pencil
        },
        // Domain colours, restated for light. Same meanings as the dark era:
        // violet identity, sky schedule, emerald money, amber achievement.
        domain: {
          violet:  '#6D28D9',
          sky:     '#0369A1',
          emerald: '#047857',
          amber:   '#B45309',
          rose:    '#BE123C',
        },
        ink: {
          bg:    '#0B1020',
          card:  '#151C32',
          line:  '#232C4A',
          text:  '#FFFFFF',
          muted: '#94A3B8',
        },
        prim:  '#5B5FEF',
        sec:   '#8B5CF6',
        acc:   '#38BDF8',
        ok:    '#22C55E',
        warn:  '#F59E0B',
        bad:   '#EF4444',
        brand: themedScale('brand'),
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [themePlugin],
}
