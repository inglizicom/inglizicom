/**
 * PIIRMI interactive's colours: the main character's own: blue #1F2A5C (his shirt, the ground and the ink) and mustard #E0A11A
 * (his jacket, the accent), with burgundy #7A1F2C (the second character's sweater) now and then, on cream and beige.
 * `green` is the main colour's old name (now the blue); same keys as before.
 */
export const P = {
  green: '#1F2A5C', greenD: '#141C42', greenS: '#EDDCC9',
  blue: '#1F2A5C', blueS: '#EDDCC9',
  orange: '#7A1F2C', orangeS: '#F5EFE3',
  gold: '#E0A11A', goldS: '#F5EFE3',
  paper: '#EEDFC7',
} as const

/** The same palette as CSS variables: --k-* for the app's shared pieces, --kk-* for the book layout (LA KAART's, repainted). */
export const PIIRMI_VARS = {
  '--k-navy': '#1F2A5C', '--k-navy2': '#2B3870', '--k-navy3': '#34437F', '--k-ink': '#0F1633',
  '--k-red': '#7A1F2C', '--k-redD': '#1F2A5C', '--k-redS': '#EDDCC9',
  '--k-saff': '#E0A11A', '--k-saffD': '#1F2A5C', '--k-saffS': '#EFE0C6',
  '--k-cream': '#F7F0E2', '--k-paper': '#EEDFC7', '--k-line': '#D6C29A', '--k-grey': '#6B4A3E', '--k-navyS': '#EDDCC9',
  '--k-green': '#1E8E5A', '--k-greenS': '#E5F5EC',
  '--kk-sp2': '#34437F',
  '--kk-linebg': 'transparent',
  '--kk-navy': '#1F2A5C', '--kk-red': '#7A1F2C', '--kk-mustard': '#E0A11A', '--kk-saffron': '#E9D9BC', '--kk-soft': '#EFE0C6', '--kk-paper': '#F5EFE3', '--kk-line': '#D6C29A', '--kk-grey': '#6B4A3E', '--kk-beige': '#EEDFC7', '--kk-deep': '#1F2A5C',
} as const
