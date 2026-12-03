// S4 · Short lessons — a phone scrolls through bite-size lesson cards, a
// stopwatch badge lands with "5–8 دقايق", then exercise cards fly in and get
// checked one after another.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useAnim } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Check, Play, Stopwatch } from "../components/icons";

const LESSONS = [
  ["Greetings", "5:20"], ["Present Simple", "6:40"], ["Questions", "7:15"],
  ["Daily Routine", "5:55"], ["Past Simple", "8:00"], ["Phrasal Verbs", "6:10"], ["Small Talk", "7:30"],
];

export const S4Lessons: React.FC = () => {
  const { frame, at, sp, ramp, float } = useAnim();
  const scroll = interpolate(frame, [at(CUE.lessons + 0.8), at(CUE.cut4)], [0, 560], {
    easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <At top={210}>
        <Words text="دروس قصيرة وتمارين" at={CUE.lessons} size={96} />
      </At>

      {/* phone */}
      <div style={{ position: "absolute", left: 250, top: 420 }}>
        <Enter at={CUE.lessons + 0.05} y={420} s={0.9} r={8} cfg={theme.spring.smooth}>
          <div style={{ transform: `translateY(${float(0, 6)}px)` }}>
            <Card at={CUE.lessons + 0.05} pad={0} radius={76} style={{ width: 560, height: 1060, overflow: "hidden", position: "relative", borderWidth: 12 }}>
              <div style={{ position: "absolute", top: 18, left: "50%", width: 150, height: 34, marginLeft: -75, background: theme.colors.ink, borderRadius: 20, zIndex: 2 }} />
              <div style={{ position: "absolute", top: 70, left: 32, right: 32, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2, background: theme.colors.card, paddingBottom: 12 }}>
                <span style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 40 }}>Inglizi</span>
                <span style={{ width: 52, height: 52, borderRadius: "50%", background: theme.colors.ink }} />
              </div>
              <div style={{ position: "absolute", top: 150, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 10, left: 28, right: 28, transform: `translateY(${-scroll}px)` }}>
                {LESSONS.map(([title, dur], i) => (
                  <Enter key={title} at={CUE.lessons + 0.35} delay={Math.min(i, 4) * 4} y={80} s={0.92}>
                    <div style={{
                      display: "flex", gap: 20, alignItems: "center", padding: 16, marginBottom: 20, borderRadius: 26,
                      border: `4px solid ${theme.colors.ink}`, background: "#fff",
                    }}>
                      <div style={{ width: 150, height: 104, borderRadius: 18, background: theme.colors.ink, display: "grid", placeItems: "center", flex: "none" }}>
                        <Play size={52} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 30, direction: "rtl", textAlign: "left", color: theme.colors.dim }}>الدرس {i + 1}</div>
                        <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 32, lineHeight: 1.15 }}>{title}</div>
                        <div style={{
                          display: "inline-block", marginTop: 6, fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 24,
                          border: `3px solid ${theme.colors.ink}`, borderRadius: 999, padding: "0 12px",
                        }}>{dur}</div>
                      </div>
                    </div>
                  </Enter>
                ))}
              </div>
              </div>
            </Card>
          </div>
        </Enter>
      </div>

      {/* 5–8 minutes badge */}
      <div style={{ position: "absolute", left: 40, top: 560 }}>
        <Enter at={CUE.minutes} y={-60} s={0.3} r={-30} cfg={theme.spring.bouncy} style={{ transform: "rotate(-6deg)" }}>
          <Card at={CUE.minutes} fill={theme.colors.hero} pad="18px 32px 22px">
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Stopwatch size={96} angle={ramp(CUE.minutes, 3, theme.ease.inOut) * 720} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 88, lineHeight: 1 }}>5–8</div>
                <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 48, lineHeight: 1.3 }}>دقايق</div>
              </div>
            </div>
          </Card>
        </Enter>
      </div>

      {/* exercises */}
      {[0, 1, 2].map((i) => {
        const t = CUE.exercises + i * 0.22;
        return (
          <div key={i} style={{ position: "absolute", left: 600, top: 960 + i * 150 }}>
            <Enter at={t} x={260} y={0} s={0.8} r={10} cfg={theme.spring.snappy} style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>
              <Card at={t} pad="16px 30px 18px">
                <div style={{ display: "flex", direction: "rtl", alignItems: "center", gap: 20 }}>
                  <div style={{
                    width: 66, height: 66, borderRadius: "50%", display: "grid", placeItems: "center",
                    background: theme.colors.right, border: `4px solid ${theme.colors.ink}`,
                    transform: `scale(${sp(t + 0.15, theme.spring.bouncy)})`,
                  }}>
                    <Check size={44} draw={ramp(t + 0.2, 0.25)} />
                  </div>
                  <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 52 }}>تمرين {i + 1}</span>
                </div>
              </Card>
            </Enter>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
