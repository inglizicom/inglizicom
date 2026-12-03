// LevelSpot · one level in the spotlight (used for LA KAART, PIIRMI, VIIZA).
// The level's colour disc fills in behind, the student's book swings round in
// 3D with a gloss sweep, two real inside pages fan out from behind it, and a
// chip pops for each thing the voice names. Scenes whip in from the right and
// out to the left, so the three levels read as one sweep.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { At, Card, Enter } from "../components/kit";
import { Book, Page } from "../components/Book";
import { Check } from "../components/icons";
import { LEVELS, type LevelId } from "./timing";

export const LevelSpot: React.FC<{
  id: LevelId; start: number; end: number; pages: [string, string]; chips: [string, number][];
}> = ({ id, start, end, pages, chips }) => {
  const { frame, at, sp, ramp, breathe } = useAnim();
  const L = LEVELS[id];
  const whipIn = interpolate(frame, [at(start) - 2, at(start) + 9], [1, 0], { easing: theme.ease.out, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const whipOut = interpolate(frame, [at(end) - 8, at(end)], [0, 1], { easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = whipIn * 1250 - whipOut * 1250;
  const blur = (whipIn + whipOut) * 14;

  const disc = sp(start + 0.05, theme.spring.smooth);
  const book = sp(start + 0.1, theme.spring.smooth);
  const W = 440;

  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>
      {/* colour world */}
      <div style={{
        position: "absolute", left: 540 - 470, top: 1000 - 470, width: 940, height: 940, borderRadius: "50%",
        background: `radial-gradient(circle at 35% 30%, ${L.colour}, ${L.colour}DD 60%, ${L.colour}AA)`,
        transform: `scale(${disc * breathe(0, 0.012)})`,
      }} />
      <div style={{
        position: "absolute", left: 540 - 470 + 18, top: 1000 - 470 + 14, width: 940, height: 940, borderRadius: "50%",
        border: `6px solid ${theme.colors.ink}`, transform: `scale(${sp(start + 0.15, theme.spring.smooth)}) rotate(${frame * 0.2}deg)`,
        borderStyle: "dashed", opacity: 0.5,
      }} />

      {/* inside pages fanning out from behind the book */}
      {pages.map((src, i) => {
        const p = sp(start + 0.45 + i * 0.12, theme.spring.smooth);
        const side = i === 0 ? 1 : -1;
        return (
          <div key={src} style={{
            position: "absolute", left: 540 - 175, top: 1000 - 250, opacity: Math.min(1, p * 3),
            transform: `translateX(${side * lerp(0, 250, p)}px) translateY(${lerp(20, side * 30, p)}px) rotate(${side * lerp(0, 9, p)}deg) scale(${lerp(0.6, 1, p)})`,
          }}>
            <Page src={src} width={350} />
          </div>
        );
      })}

      <div style={{
        position: "absolute", left: 540 - W / 2, top: 1000 - (W * 1.414) / 2,
        transform: `translateY(${lerp(500, 0, book)}px) scale(${lerp(0.7, 1, book) * breathe(20, 0.01)})`,
      }}>
        <Book src={`${id}-book`} width={W} depth={30} rotY={lerp(-70, -14, book) + Math.sin(frame / 25) * 6} rotX={4}
          gloss={ramp(start + 0.5, 0.8) * 1.2 - 0.1} />
      </div>

      <At top={185}>
        <Enter at={start + 0.1} y={-40} s={0.6} cfg={theme.spring.bouncy}>
          <div style={{
            background: theme.colors.ink, color: theme.colors.card, borderRadius: 999, padding: "6px 34px 10px",
            fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 44, direction: "ltr",
          }}>{L.level}</div>
        </Enter>
      </At>
      <At top={285}>
        <Enter at={start + 0.25} y={40} s={0.9}>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 70, direction: "rtl" }}>{L.tag}</div>
        </Enter>
      </At>

      <At top={1450}>
        <div style={{ display: "flex", direction: "rtl", gap: 22 }}>
          {chips.map(([text, t], i) => (
            <Enter key={text} at={t} y={60} s={0.5} r={i % 2 ? 8 : -8} cfg={theme.spring.bouncy}>
              <Card at={t} pad="12px 28px 16px" radius={999}>
                <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 14 }}>
                  <span style={{
                    width: 46, height: 46, borderRadius: "50%", background: L.colour, display: "grid", placeItems: "center",
                    transform: `scale(${sp(t + 0.12, theme.spring.bouncy)})`,
                  }}><Check size={32} draw={ramp(t + 0.15, 0.25)} /></span>
                  <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 52 }}>{text}</span>
                </div>
              </Card>
            </Enter>
          ))}
        </div>
      </At>
    </AbsoluteFill>
  );
};
