// S5 · Voice correction — a chat with the teacher: the student's voice note
// is sent and plays, the teacher types, a correction comes back, and a
// "weekly follow-up" chip pins it down.
import React from "react";
import { AbsoluteFill } from "remotion";
import { useAnim, lerp } from "../anim";
import { CUE } from "../timing";
import { theme } from "../theme";
import { At, Card, Enter, Words } from "../components/kit";
import { Calendar, Mic, Play } from "../components/icons";
import { LOGO, LogoPart } from "../components/brand";

const BARS = Array.from({ length: 30 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 0.75);

export const S5Voice: React.FC = () => {
  const { frame, sp, ramp, exit } = useAnim();
  const played = ramp(CUE.voiceNote + 0.4, CUE.teacher - CUE.voiceNote - 0.2, theme.ease.inOut);
  const typingIn = sp(CUE.teacher - 0.1, theme.spring.snappy);
  const typingOut = ramp(CUE.reply - 0.1, 0.15, theme.ease.in);

  return (
    <AbsoluteFill>
      <At top={200}>
        <div style={{ position: "relative", height: 140, width: 1080 }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - exit(CUE.teacher, 8), transform: `translateY(${-40 * exit(CUE.teacher, 8)}px)` }}>
            <Words text="صيفط التسجيل ديالك" at={CUE.voiceNote} size={84} />
          </div>
          <div style={{ position: "absolute", inset: 0 }}>
            <Words text="والأستاذ يصحح ليك *النطق*" at={CUE.teacher} size={72} />
          </div>
        </div>
      </At>

      <div style={{ position: "absolute", left: 70, top: 390 }}>
        <Enter at={CUE.voiceNote - 0.1} y={200} s={0.92} r={-4} cfg={theme.spring.smooth}>
          <Card at={CUE.voiceNote - 0.1} pad={0} radius={46} style={{ width: 940, height: 960, overflow: "hidden", position: "relative" }}>
            {/* header */}
            <div style={{ height: 150, background: theme.colors.ink, display: "flex", direction: "rtl", alignItems: "center", gap: 26, padding: "0 36px" }}>
              <div style={{ width: 100, height: 100, borderRadius: "50%", background: theme.colors.card, position: "relative", overflow: "hidden", flex: "none" }}>
                <div style={{ position: "absolute", left: 30, top: 6 }}>
                  <LogoPart region={LOGO.tower} scale={2.0} style={{ left: 0, top: 0 }} />
                </div>
              </div>
              <div style={{ color: theme.colors.card }}>
                <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 52, lineHeight: 1.2 }}>الأستاذ</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: theme.fonts.en, fontWeight: 600, fontSize: 28, direction: "ltr" }}>
                  <span style={{ width: 16, height: 16, borderRadius: "50%", background: theme.colors.right }} /> online
                </div>
              </div>
            </div>

            {/* student voice note (right) */}
            <div style={{ position: "absolute", right: 34, top: 200 }}>
              <Enter at={CUE.voiceNote} x={120} y={60} s={0.7} cfg={theme.spring.bouncy}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 20, padding: "22px 28px", borderRadius: "36px 36px 8px 36px",
                  background: theme.colors.ink, color: theme.colors.card, width: 640, boxSizing: "border-box",
                }}>
                  <div style={{ width: 76, height: 76, borderRadius: "50%", background: theme.colors.card, display: "grid", placeItems: "center", flex: "none" }}>
                    <Play size={40} color={theme.colors.ink} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, height: 80, flex: 1 }}>
                    {BARS.map((h, i) => {
                      const on = i / BARS.length < played;
                      const live = on && i / BARS.length > played - 0.08 ? 1 + Math.sin(frame * 1.3 + i) * 0.25 : 1;
                      return <div key={i} style={{ flex: 1, height: `${h * 100 * live}%`, borderRadius: 6, background: on ? theme.colors.card : "rgba(255,255,255,0.35)" }} />;
                    })}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, flex: "none" }}>
                    <div style={{ width: 54, height: 54, borderRadius: "50%", background: theme.colors.card, display: "grid", placeItems: "center" }}>
                      <Mic size={34} />
                    </div>
                    <span style={{ fontFamily: theme.fonts.en, fontWeight: 600, fontSize: 24 }}>0:07</span>
                  </div>
                </div>
              </Enter>
            </div>

            {/* typing indicator (left) */}
            <div style={{ position: "absolute", left: 34, top: 420, opacity: Math.min(1, typingIn * 1.5) * (1 - typingOut), transform: `scale(${lerp(0.6, 1, typingIn)})`, transformOrigin: "0% 100%" }}>
              <div style={{ display: "flex", gap: 14, padding: "26px 34px", borderRadius: "36px 36px 36px 8px", border: `5px solid ${theme.colors.ink}`, background: "#fff" }}>
                {[0, 1, 2].map((i) => (
                  <span key={i} style={{ width: 20, height: 20, borderRadius: "50%", background: theme.colors.ink, transform: `translateY(${Math.sin(frame / 3 - i) * 7}px)` }} />
                ))}
              </div>
            </div>

            {/* teacher reply (left) */}
            <div style={{ position: "absolute", left: 34, top: 420 }}>
              <Enter at={CUE.reply} x={-100} y={50} s={0.7} cfg={theme.spring.bouncy}>
                <div style={{
                  width: 700, boxSizing: "border-box", padding: "26px 34px 30px", borderRadius: "36px 36px 36px 8px",
                  border: `5px solid ${theme.colors.ink}`, background: "#fff", fontFamily: theme.fonts.en,
                }}>
                  <div style={{ fontWeight: 900, fontSize: 52 }}>Great job!</div>
                  <div style={{ fontWeight: 600, fontSize: 40, marginTop: 8, color: theme.colors.inkSoft }}>
                    Just one fix: <b style={{ color: theme.colors.ink }}>think</b> → <b style={{ color: theme.colors.right }}>/θɪŋk/</b>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <svg key={i} width={44} height={44} viewBox="0 0 24 24" style={{ transform: `scale(${sp(CUE.reply + 0.3, theme.spring.bouncy, i * 3)})` }}>
                        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill={theme.colors.ink} />
                      </svg>
                    ))}
                  </div>
                </div>
              </Enter>
            </div>

            {/* follow-up */}
            <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center" }}>
              <Enter at={CUE.followUp} y={80} s={0.5} r={-6} cfg={theme.spring.bouncy}>
                <div style={{
                  display: "flex", direction: "rtl", alignItems: "center", gap: 20, padding: "16px 36px 20px",
                  borderRadius: 999, background: theme.colors.right, color: "#fff", border: `5px solid ${theme.colors.ink}`,
                }}>
                  <Calendar size={58} />
                  <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 50 }}>ويتابعك كل أسبوع</span>
                </div>
              </Enter>
            </div>
          </Card>
        </Enter>
      </div>
    </AbsoluteFill>
  );
};
