// B1 · Hook — all nine books rain onto the paper into a heap (workbooks and
// vocabulary first, the three student's books land on top), then the logo
// answers the question.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { At, Words } from "../components/kit";
import { Book } from "../components/Book";
import { LOGO, LogoPart, logoSize } from "../components/brand";
import { BCUE } from "./timing";

/** Drop order = paint order: last in lands on top. [cover, centre x, centre y, rotation] */
export const HEAP: [string, number, number, number][] = [
  ["piirmi-vocab", 545, 830, -4], ["lakaart-workbook", 300, 900, 10], ["viiza-workbook", 790, 880, -12],
  ["lakaart-vocab", 320, 1240, -16], ["piirmi-workbook", 770, 1220, 14], ["viiza-vocab", 560, 1300, 4],
  ["lakaart-book", 330, 1090, -7], ["viiza-book", 760, 1080, 8], ["piirmi-book", 545, 1010, 2],
];
export const dropAt = (i: number) => 0.35 + i * 0.17;

export const B1Hook: React.FC = () => {
  const { sp, exit, breathe } = useAnim();
  const W = 280;
  const { scale } = logoSize(560);
  const logo = sp(BCUE.here + 0.5, theme.spring.stamp);

  return (
    <AbsoluteFill>
      {HEAP.map(([src, x, y, r], i) => {
        const p = sp(dropAt(i), theme.spring.stamp);
        const top = i >= 6;
        return (
          <div key={src} style={{
            position: "absolute", left: x - W / 2, top: y - (W * 1.414) / 2,
            opacity: p > 0.01 ? 1 : 0,
            transform: `translateY(${lerp(-1300, 0, p)}px) rotate(${r + lerp(i % 2 ? 40 : -40, 0, p)}deg) scale(${lerp(1.25, 1, p) * (top ? breathe(i * 9, 0.01) : 1)})`,
          }}>
            <Book src={src} width={top ? W + 30 : W} rotY={top ? -8 : 0} depth={top ? 22 : 16} />
          </div>
        );
      })}

      <At top={200}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - exit(BCUE.here, 8), transform: `translateY(${-60 * exit(BCUE.here, 8)}px)` }}>
          <Words text="بغيتي تتعلم الإنجليزية" at={BCUE.ask} size={80} />
          <Words text="من *الكتاب*؟" at={BCUE.ask + 1.0} size={112} per={4} />
        </div>
      </At>

      <At top={190}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Words text="ها هوما الكتب ديال" at={BCUE.here} size={76} />
          <div style={{ position: "relative", width: 560, height: logoSize(560).height,
            opacity: Math.min(1, logo * 4), transform: `scale(${lerp(2, 1, logo)}) rotate(${lerp(-8, 0, logo)}deg)` }}>
            <LogoPart region={LOGO.bbox} scale={scale} />
          </div>
        </div>
      </At>
    </AbsoluteFill>
  );
};
