// theme.ts — the single source of truth for the trailer's look and motion.
// "Ink & Paper": the logo's black ink on warm paper, one yellow highlighter.
// Never inline a colour, easing or spring config in a scene.
import { Easing } from "remotion";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

const cairo = loadCairo("normal", { weights: ["700", "800", "900"], subsets: ["arabic", "latin"] });
const poppins = loadPoppins("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });

export const theme = {
  colors: {
    paper: "#F2ECE0",
    paperDeep: "#E6DCC8",
    card: "#FFFCF5",
    ink: "#141414",
    inkSoft: "#3B3832",
    dim: "#7A7366",
    hero: "#FFC72C", // the highlighter — at most one yellow element per frame
    wrong: "#E0452F",
    right: "#1E9E5A",
  },
  fonts: {
    ar: cairo.fontFamily,
    en: poppins.fontFamily,
  },
  card: { border: 6, radius: 34, shadow: 14 },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1), // entrances
    inOut: Easing.bezier(0.83, 0, 0.17, 1), // moves, wipes, Ken Burns
    in: Easing.bezier(0.7, 0, 0.84, 0), // exits only
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 }, // words, chips
    smooth: { damping: 20, stiffness: 90, mass: 1 }, // big cards, phone
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 }, // stickers, badges
    stamp: { damping: 16, stiffness: 320, mass: 0.8 }, // things slammed onto paper
  },
} as const;
