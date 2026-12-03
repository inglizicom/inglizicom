// S3 · Free level test — a quiz card answers itself (tap, green row, check),
// the level bar fills to A2, a "فابور" sticker is slapped on, and a route to
// a flag draws underneath for "the path that fits you".
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Check, Flag } from "../components/icons";

const OPTIONS = ["speak", "speaks", "speaking"];
const LEVELS = ["A0", "A1", "A2", "B1", "B2"];
const CORRECT = 1;

const mixHex = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], k))).join(",")})`;
};

export const S3Test: React.FC = () => {
  const { sp, ramp, breathe } = useAnim();
  const pick = sp(CUE.answer, theme.spring.snappy);
  const tap = ramp(CUE.answer - 0.05, 0.45);
  const fill = ramp(CUE.level, 0.7, theme.ease.inOut) * 3; // segments filled (to A2)
  const sticker = sp(CUE.free - 0.1, theme.spring.stamp);
  const route = ramp(CUE.path + 0.2, 0.9, theme.ease.inOut);

  return (
    <AbsoluteFill>
      <At top={230}>
        <Enter at={CUE.test} y={-40} s={0.6} cfg={theme.spring.bouncy}>
          <div style={{
            background: theme.colors.ink, color: theme.colors.card, borderRadius: 999, padding: "8px 42px 14px",
            fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 60, direction: "rtl",
          }}>اختبار المستوى</div>
        </Enter>
      </At>

      <At top={400}>
        <Enter at={CUE.test + 0.1} y={160} s={0.9} r={4} cfg={theme.spring.smooth}>
          <Card at={CUE.test + 0.1} pad="40px 50px 46px" style={{ width: 860, boxSizing: "border-box", position: "relative" }}>
            <div style={{ fontFamily: theme.fonts.en, direction: "ltr" }}>
              <div style={{ fontSize: 32, fontWeight: 600, color: theme.colors.dim }}>Question 3 / 10</div>
              <div style={{ fontSize: 60, fontWeight: 800, marginTop: 8, letterSpacing: -1 }}>
                She <span style={{ display: "inline-block", width: 150, borderBottom: `6px solid ${theme.colors.ink}`, transform: "translateY(-12px)" }} /> English every day.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 30 }}>
                {OPTIONS.map((o, i) => {
                  const ok = i === CORRECT;
                  const k = ok ? pick : 0;
                  return (
                    <Enter key={o} at={CUE.test + 0.35} delay={i * 4} x={-60} y={0} s={0.95}>
                      <div style={{
                        position: "relative", display: "flex", alignItems: "center", gap: 24, padding: "16px 26px",
                        borderRadius: 26, border: `5px solid ${theme.colors.ink}`, fontSize: 50, fontWeight: 800,
                        background: ok ? mixHex(theme.colors.card, theme.colors.right, k) : theme.colors.card,
                        color: ok ? mixHex(theme.colors.ink, "#ffffff", k) : theme.colors.ink,
                        transform: `scale(${ok ? 1 + Math.sin(Math.min(1, tap) * Math.PI) * 0.05 : 1})`,
                      }}>
                        <span style={{
                          width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 34,
                          border: `4px solid currentColor`,
                        }}>{ok && k > 0.3 ? <Check size={40} draw={ramp(CUE.answer + 0.1, 0.3)} color="#fff" /> : String.fromCharCode(65 + i)}</span>
                        {o}
                        {ok && tap > 0 && tap < 1 && (
                          <span style={{
                            position: "absolute", right: 90, top: "50%", width: 120, height: 120, marginTop: -60, borderRadius: "50%",
                            border: `6px solid ${theme.colors.ink}`, opacity: 1 - tap, transform: `scale(${lerp(0.2, 1.6, tap)})`,
                          }} />
                        )}
                      </div>
                    </Enter>
                  );
                })}
              </div>

              <Enter at={CUE.level - 0.15} y={30} s={0.95}>
                <div style={{ marginTop: 34 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, fontWeight: 800 }}>
                    <span>Your level</span>
                    <span style={{
                      display: "inline-block", transform: `scale(${sp(CUE.level + 0.7, theme.spring.bouncy)})`,
                      background: theme.colors.ink, color: theme.colors.card, borderRadius: 12, padding: "0 16px",
                    }}>A2</span>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                    {LEVELS.map((l, i) => (
                      <div key={l} style={{ flex: 1 }}>
                        <div style={{ height: 30, borderRadius: 10, border: `4px solid ${theme.colors.ink}`, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${Math.max(0, Math.min(1, fill - i)) * 100}%`, background: theme.colors.ink }} />
                        </div>
                        <div style={{ fontSize: 26, fontWeight: 800, textAlign: "center", marginTop: 6, color: i < 3 ? theme.colors.ink : theme.colors.dim }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Enter>
            </div>
          </Card>
        </Enter>
      </At>

      {/* the sticker */}
      <div style={{
        position: "absolute", left: 720, top: 640, width: 330, height: 330,
        opacity: Math.min(1, sticker * 4), transform: `scale(${lerp(2.4, 1, sticker) * breathe(10, 0.015)}) rotate(${lerp(40, 14, sticker)}deg)`,
      }}>
        <svg viewBox="0 0 200 200" width={330} height={330} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <polygon fill={theme.colors.hero} stroke={theme.colors.ink} strokeWidth={6} strokeLinejoin="round"
            points={Array.from({ length: 28 }, (_, i) => {
              const a = (i / 28) * Math.PI * 2, r = i % 2 ? 84 : 98;
              return `${100 + r * Math.cos(a)},${100 + r * Math.sin(a)}`;
            }).join(" ")} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 84, lineHeight: 1.1 }}>فابور</div>
          <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 38, letterSpacing: 4 }}>FREE</div>
        </div>
      </div>

      <At top={1420}>
        <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 20 }}>
          <Words text="ونقترحو عليك الطريق المناسب" at={CUE.path} size={56} />
          <div style={{ position: "relative", width: 150, height: 90 }}>
            {/* RTL: the dotted route draws from the words toward the flag */}
            <svg width={150} height={90} viewBox="0 0 150 90" fill="none"
              style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${(1 - route) * 100}%)` }}>
              <path d="M140 70 C 110 80, 90 20, 60 40 S 20 60, 12 30" pathLength={1} stroke={theme.colors.ink} strokeWidth={6}
                strokeDasharray="0.06 0.04" strokeLinecap="round" />
            </svg>
            <div style={{ position: "absolute", left: -30, top: -50, transform: `scale(${sp(CUE.path + 1.0, theme.spring.bouncy)})` }}>
              <Flag size={80} />
            </div>
          </div>
        </div>
      </At>
    </AbsoluteFill>
  );
};
