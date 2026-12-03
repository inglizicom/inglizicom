// B2 · Three levels — the three student's books land on a staircase that
// climbs from A0 (right, where Arabic starts reading) to B1 (left), and an
// ink arrow sweeps up the steps.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { At, Words } from "../components/kit";
import { Book } from "../components/Book";
import { BCUE, LEVELS } from "./timing";

const STEPS = [
  { id: "lakaart", x: 800, base: 1430 },
  { id: "piirmi", x: 540, base: 1310 },
  { id: "viiza", x: 280, base: 1190 },
] as const;

export const B2Levels: React.FC = () => {
  const { sp, ramp, breathe, float } = useAnim();
  const W = 250, H = W * 1.414;
  const arrow = ramp(BCUE.range + 0.1, 0.9, theme.ease.inOut);

  return (
    <AbsoluteFill>
      <At top={190}>
        <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 24 }}>
          <div style={{ transform: `scale(${sp(BCUE.three, theme.spring.bouncy)})`, fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 190, lineHeight: 1 }}>3</div>
          <Words text="ديال المستويات" at={BCUE.three + 0.15} size={96} />
        </div>
      </At>
      <At top={420}>
        <Words text="من الصفر حتى *B1*" at={BCUE.range} size={72} />
      </At>

      {STEPS.map((s, i) => {
        const L = LEVELS[s.id];
        const step = sp(BCUE.three + 0.1 + i * 0.12, theme.spring.smooth);
        const land = sp(BCUE.three + 0.35 + i * 0.15, theme.spring.stamp);
        return (
          <React.Fragment key={s.id}>
            <div style={{
              position: "absolute", left: s.x - 150, top: s.base, width: 300, height: 1700 - s.base,
              background: theme.colors.card, border: `6px solid ${theme.colors.ink}`, borderRadius: "22px 22px 0 0",
              boxShadow: `10px 0 0 ${theme.colors.ink}`, transformOrigin: "50% 100%", transform: `scaleY(${step})`,
            }}>
              <div style={{ height: 22, background: L.colour, borderRadius: "14px 14px 0 0" }} />
              <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 40, textAlign: "center", marginTop: 14, direction: "ltr" }}>
                {L.level.split("· ")[1]}
              </div>
            </div>
            <div style={{
              position: "absolute", left: s.x - W / 2, top: s.base - H - 4, opacity: land > 0.01 ? 1 : 0,
              transform: `translateY(${lerp(-900, float(i * 20, 5), land)}px) rotate(${lerp(-20, 0, land)}deg) scale(${breathe(i * 15, 0.01)})`,
            }}>
              <Book src={`${s.id}-book`} width={W} rotY={-10} gloss={ramp(BCUE.range + 0.2 + i * 0.15, 0.6) * 1.2 - 0.1} />
            </div>
          </React.Fragment>
        );
      })}

      {/* the climb */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${(1 - arrow) * 100}%)` }}>
        <path d="M940 1000 C 860 860, 720 860, 640 860 S 430 740, 330 640 L 200 560" fill="none" stroke={theme.colors.ink}
          strokeWidth={12} strokeLinecap="round" strokeDasharray="2 26" />
        <path d="M200 560 l 18 52 M200 560 l 54 -10" stroke={theme.colors.ink} strokeWidth={12} strokeLinecap="round" opacity={arrow > 0.95 ? 1 : 0} />
      </svg>
    </AbsoluteFill>
  );
};
