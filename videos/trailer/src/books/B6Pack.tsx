// B6 · The pack — each level comes as three books. They slide out of one
// stack as the voice names them (student's book, workbook, vocabulary), then
// the whole fan flips through PIIRMI and VIIZA to show every level has all three.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Book } from "../components/Book";
import { BCUE, PACK_FLIPS } from "./timing";

const KINDS = [
  { kind: "book", label: "كتاب الطالب", at: BCUE.student, x: 835, r: 9 },
  { kind: "workbook", label: "كتاب التمارين", at: BCUE.workbook, x: 540, r: 0 },
  { kind: "vocab", label: "كتاب المفردات", at: BCUE.vocab, x: 245, r: -9 },
] as const;
const ORDER = ["lakaart", "piirmi", "viiza"] as const;

export const B6Pack: React.FC = () => {
  const { frame, at, sp, breathe } = useAnim();
  const W = 290;
  // Two quick flips after the last book lands: LA KAART → PIIRMI → VIIZA.
  const flips = PACK_FLIPS;
  const flipAngle = (delay: number) => flips.reduce((a, f) => {
    const d = frame - at(f) - delay;
    return a + (d >= -4 && d <= 4 ? (d < 0 ? (d + 4) / 4 * 90 : (d - 4) / 4 * 90) : 0);
  }, 0);
  const levelIdx = (delay: number) => flips.filter((f) => frame - delay >= at(f)).length;

  return (
    <AbsoluteFill>
      <At top={200}>
        <Words text="كل مستوى فيه:" at={BCUE.pack} size={92} />
      </At>

      {KINDS.map((k, i) => {
        const p = sp(k.at - 0.1, theme.spring.smooth);
        const delay = i * 2;
        const lv = ORDER[Math.min(2, levelIdx(delay))];
        return (
          <React.Fragment key={k.kind}>
            <div style={{
              position: "absolute", left: lerp(540, k.x, p) - W / 2, top: 900 - (W * 1.414) / 2 + lerp(60, Math.abs(k.r) * 4, p),
              transform: `rotate(${lerp(0, k.r, p)}deg) scale(${lerp(0.9, 1, p) * breathe(i * 11, 0.01)})`,
              opacity: frame >= at(BCUE.pack) ? 1 : 0, zIndex: i === 1 ? 2 : 1,
            }}>
              <Book src={`${lv}-${k.kind}`} width={W} rotY={-flipAngle(delay)} depth={20} />
            </div>
            <div style={{ position: "absolute", left: k.x - 145, width: 290, top: 1230, display: "flex", justifyContent: "center" }}>
              <Enter at={k.at} y={50} s={0.6} r={k.r} cfg={theme.spring.bouncy}>
                <Card at={k.at} pad="6px 20px 10px" radius={999} fill={theme.colors.ink} color={theme.colors.card}>
                  <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 36, whiteSpace: "nowrap" }}>{k.label}</span>
                </Card>
              </Enter>
            </div>
          </React.Fragment>
        );
      })}

      {/* sticker */}
      <div style={{ position: "absolute", left: 700, top: 470, transform: `scale(${lerp(2.3, 1, sp(PACK_FLIPS[0], theme.spring.stamp))}) rotate(14deg)`, opacity: frame >= at(PACK_FLIPS[0]) ? 1 : 0 }}>
        <div style={{
          width: 250, height: 250, borderRadius: "50%", background: theme.colors.hero, border: `6px solid ${theme.colors.ink}`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `8px 8px 0 ${theme.colors.ink}`,
        }}>
          <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 92, lineHeight: 1 }}>× 3</div>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 40 }}>مستويات</div>
        </div>
      </div>

      <At top={1380}>
        <Enter at={PACK_FLIPS[0]} y={40} s={0.9}>
          <div style={{ display: "flex", gap: 16, direction: "ltr" }}>
            {ORDER.map((id, i) => (
              <span key={id} style={{
                fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 40, padding: "4px 20px", borderRadius: 14,
                border: `5px solid ${theme.colors.ink}`,
                background: levelIdx(0) === i ? theme.colors.ink : "transparent",
                color: levelIdx(0) === i ? theme.colors.card : theme.colors.ink,
              }}>{["LA KAART", "PIIRMI", "VIIZA"][i]}</span>
            ))}
          </div>
        </Enter>
      </At>
    </AbsoluteFill>
  );
};
