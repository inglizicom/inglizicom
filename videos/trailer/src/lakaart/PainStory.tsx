// PainStory: the funnel's "does this sound like you?" film. Five beats, each one a thing the learner lives:
// years of school English, a word they cannot say, words forgotten in a week, apps that begin where they cannot,
// and understanding what is said but having nothing to answer. Dark, a little heavy on purpose: the next film lifts it.
// Rendered by scripts/render-lakaart.mjs into public/lakaart/pain.mp4 (muted, plays as a loop on the page).
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame } from "remotion";
import { BookOpen, Check, Headphones, Languages, MessageCircle, Mic, Play, Smartphone, Video, X } from "lucide-react";
import { T, brico, kufi, ramp } from "../home/steps";
import { Beat, Caption, FPS, Grain, H, Mesh, Vignette, W, useSpringAt } from "./kit";

export const PAIN_FPS = FPS;
const BEAT = 100;
export const PAIN_FRAMES = BEAT * 5;

const Title: React.FC<{ n: number; children: string }> = ({ n, children }) => {
  const s = useSpringAt(2);
  return (
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", opacity: s, transform: `translateY(${(1 - s) * -20}px)`, fontFamily: brico, fontWeight: 800, fontSize: 26, letterSpacing: 10, color: "#FF9A9A" }}>
      {n} / 5 · {children}
    </div>
  );
};

/** Beat 1: seven years, seven books, one number climbing. */
const Years: React.FC = () => {
  const f = useCurrentFrame();
  const year = Math.min(7, 1 + Math.floor(f / 11));
  const BOOKS = ["#2B3FB5", "#A3262A", "#1E8E5A", "#F2B300", "#6B3FA0", "#0F7B8A", "#C2571A"];
  return (
    <Beat>
      <Title n={1}>YEARS</Title>
      <div style={{ position: "absolute", left: 120, bottom: 190, width: 420 }}>
        {BOOKS.map((c, i) => {
          const s = Math.max(0, Math.min(1, (f - 4 - i * 11) / 9));
          return (
            <div key={i} style={{ position: "absolute", left: (i % 2) * 14, bottom: i * 50, width: 360, height: 46, background: c, border: "3px solid rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", fontFamily: brico, fontWeight: 800, fontSize: 20, letterSpacing: 5, color: "#fff", opacity: s, transform: `translateY(${(1 - Easing.out(Easing.back(2))(s)) * -120}px) rotate(${(1 - s) * -6}deg)` }}>
              <span>ENGLISH</span><span>{i + 1}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 150, top: 120, width: 520, textAlign: "center" }}>
        <div style={{ direction: "rtl", fontFamily: kufi, fontWeight: 700, fontSize: 44, color: "rgba(255,255,255,0.8)" }}>السنة</div>
        <div key={year} style={{ fontFamily: brico, fontWeight: 800, fontSize: 330, lineHeight: 1, color: T.saff, textShadow: "0 0 60px rgba(242,179,0,0.35)", transform: `scale(${1 + Math.max(0, 1 - ((f % 11) / 5)) * 0.12})` }}>{year}</div>
      </div>
      <Caption text="سنوات من الإنجليزية في المدرسة" accentFrom={0} />
    </Beat>
  );
};

/** Beat 2: a word on the page, a mouth that will not open, question marks rising. */
const CannotSay: React.FC = () => {
  const f = useCurrentFrame();
  const word = "Beautiful";
  const shake = f > 34 ? Math.sin(f * 1.7) * 2 : 0;
  const dots = Math.floor(f / 10) % 4;
  return (
    <Beat>
      <Title n={2}>THE WORD</Title>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: brico, fontWeight: 800, fontSize: 190, color: "#fff", display: "flex", justifyContent: "center", transform: `translateX(${shake}px)` }}>
        {Array.from(word).map((c, i) => {
          const s = Math.max(0, Math.min(1, (f - 4 - i * 3) / 9));
          return <span key={i} style={{ opacity: s, transform: `translateY(${(1 - s) * 40}px)` }}>{c}</span>;
        })}
      </div>
      {/* the bubble that stays empty */}
      <div style={{ position: "absolute", left: W / 2 - 150, top: 400, width: 300, height: 96, borderRadius: 48, border: "5px dashed rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, opacity: ramp(f, 30, 10) }}>
        {[0, 1, 2].map((k) => <div key={k} style={{ width: 20, height: 20, borderRadius: 20, background: k < dots ? T.saff : "rgba(255,255,255,0.25)" }} />)}
      </div>
      {Array.from({ length: 9 }, (_, i) => {
        const t = ((f * 1.2 + i * 17) % 90) / 90;
        const x = 160 + i * 120 + Math.sin(f / 9 + i) * 14;
        return <div key={i} style={{ position: "absolute", left: x, top: 500 - t * 400, fontFamily: brico, fontWeight: 800, fontSize: 60 + (i % 3) * 20, color: "#FF9A9A", opacity: Math.sin(t * Math.PI) * 0.8 * ramp(f, 36, 8) }}>?</div>;
      })}
      <Caption text="تقرأ الكلمة… ولا تعرف كيف تُنطق" accentFrom={3} />
    </Beat>
  );
};

/** Beat 3: a list learned by heart, fading away day by day. */
const Forgotten: React.FC = () => {
  const f = useCurrentFrame();
  const day = Math.min(7, 1 + Math.floor(Math.max(0, f - 8) / 11));
  const ROWS = [["apple", "تفاحة"], ["window", "نافذة"], ["always", "دائمًا"], ["borrow", "يستعير"], ["beautiful", "جميل"], ["because", "لأن"]];
  return (
    <Beat>
      <Title n={3}>A WEEK LATER</Title>
      <div style={{ position: "absolute", left: 130, top: 90, width: 600 }}>
        {ROWS.map(([en, ar], i) => {
          const gone = ramp(f, 24 + i * 9, 26);
          return (
            <div key={en} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "3px 26px", marginBottom: 8, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.35)", opacity: ramp(f, i * 3, 8) * (1 - gone * 0.92), filter: `blur(${gone * 8}px)`, transform: `translateX(${gone * -70}px)` }}>
              <span style={{ fontFamily: brico, fontWeight: 800, fontSize: 38, color: "#fff" }}>{en}</span>
              <span style={{ direction: "rtl", fontFamily: kufi, fontWeight: 700, fontSize: 32, color: "rgba(255,255,255,0.8)" }}>{ar}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 120, top: 150, width: 380, textAlign: "center" }}>
        <div style={{ direction: "rtl", fontFamily: kufi, fontWeight: 700, fontSize: 40, color: "rgba(255,255,255,0.8)" }}>اليوم</div>
        <div key={day} style={{ fontFamily: brico, fontWeight: 800, fontSize: 250, lineHeight: 1, color: day >= 7 ? "#FF7A7A" : T.saff, transform: `scale(${1 + Math.max(0, 1 - ((f - 8) % 11) / 5) * 0.12})` }}>{day}</div>
        <div style={{ marginTop: 14, height: 14, background: "rgba(255,255,255,0.2)" }}><div style={{ height: "100%", width: `${(day / 7) * 100}%`, background: day >= 7 ? "#FF7A7A" : T.saff }} /></div>
      </div>
      <Caption text="حفظت قوائم… ونسيتها بعد أسبوع" accentFrom={2} size={52} />
    </Beat>
  );
};

/** Beat 4: app after app, video after video, none of them starting where you are. */
const Apps: React.FC = () => {
  const f = useCurrentFrame();
  const icons = [Play, Smartphone, Video, Headphones, Mic, BookOpen, MessageCircle, Languages];
  const tones = ["#2B3FB5", "#A3262A", "#1E8E5A", "#6B3FA0", "#0F7B8A", "#C2571A", "#2B3FB5", "#1E8E5A"];
  const cross = ramp(f, 56, 22, Easing.inOut(Easing.cubic));
  return (
    <Beat>
      <Title n={4}>TRIED EVERYTHING</Title>
      <div style={{ position: "absolute", left: W / 2 - 340, top: 120, width: 680, display: "grid", gridTemplateColumns: "repeat(4, 150px)", gap: 26 }}>
        {icons.map((Icon, i) => {
          const s = Math.max(0, Math.min(1, (f - i * 4) / 10));
          return (
            <div key={i} style={{ width: 150, height: 150, borderRadius: 34, background: tones[i], display: "flex", alignItems: "center", justifyContent: "center", opacity: (0.3 + 0.7 * s) * (1 - cross * 0.55), transform: `scale(${0.4 + 0.6 * Easing.out(Easing.back(2.2))(s)}) rotate(${(1 - s) * 18}deg)`, boxShadow: "0 18px 36px rgba(0,0,0,0.35)" }}>
              <Icon size={74} color="#fff" strokeWidth={2.4} />
            </div>
          );
        })}
      </div>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <line x1={W / 2 - 360} y1={110} x2={W / 2 - 360 + 720 * cross} y2={110 + 340 * cross} stroke="#FF5A5A" strokeWidth={22} strokeLinecap="round" />
        <line x1={W / 2 + 360} y1={110} x2={W / 2 + 360 - 720 * cross} y2={110 + 340 * cross} stroke="#FF5A5A" strokeWidth={22} strokeLinecap="round" />
      </svg>
      <Caption text="جرّبت تطبيقات وفيديوهات… وكلها تبدأ من حيث لا تعرف" accentFrom={4} size={54} />
    </Beat>
  );
};

/** Beat 5: you understand what is said; your own bubble stays empty. */
const Silence: React.FC = () => {
  const f = useCurrentFrame();
  const said = "How are you?";
  const typed = Math.min(said.length, Math.floor(Math.max(0, f - 8) / 2.6));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const understood = f > 44;
  return (
    <Beat>
      <Title n={5}>THEN YOUR TURN</Title>
      <div style={{ position: "absolute", left: 120, top: 130, minWidth: 520, background: "#fff", color: T.navy, padding: "26px 40px", fontFamily: brico, fontWeight: 800, fontSize: 64, borderRadius: "36px 36px 36px 6px", boxShadow: "0 18px 40px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", gap: 22 }}>
        {said.slice(0, typed)}
        {understood && <span style={{ display: "inline-flex", width: 58, height: 58, borderRadius: 58, background: T.green, alignItems: "center", justifyContent: "center", transform: `scale(${Math.min(1, (f - 44) / 8)})` }}><Check size={36} color="#fff" strokeWidth={4} /></span>}
      </div>
      <div style={{ position: "absolute", right: 120, top: 330, width: 520, height: 120, border: "5px dashed rgba(255,255,255,0.55)", borderRadius: "36px 36px 6px 36px", display: "flex", alignItems: "center", paddingLeft: 40, opacity: ramp(f, 50, 10) }}>
        <div style={{ width: 6, height: 62, background: cursor ? T.saff : "transparent" }} />
      </div>
      <div style={{ position: "absolute", right: 120, top: 484, width: 520, display: "flex", alignItems: "center", gap: 6, opacity: ramp(f, 58, 10) }}>
        {Array.from({ length: 40 }, (_, i) => <div key={i} style={{ flex: 1, height: 4 + (f > 60 ? Math.abs(Math.sin(f / 3 + i)) * 1.2 : 0), background: "#FF9A9A" }} />)}
      </div>
      <div style={{ position: "absolute", right: 120, top: 504, width: 520, textAlign: "right", opacity: ramp(f, 62, 10) }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: brico, fontWeight: 800, fontSize: 26, color: "#FF9A9A" }}><X size={26} strokeWidth={4} /> silence</span>
      </div>
      <Caption text="تفهم ما يُقال… ولا تجد ما تقوله" accentFrom={3} />
    </Beat>
  );
};

export const PainStory: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [PAIN_FRAMES - 10, PAIN_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#0B0F33", opacity: out }}>
      <Mesh base="#0B0F33" tones={["rgba(163,38,42,0.55)", "rgba(43,63,181,0.5)", "rgba(26,34,117,0.6)"]} />
      <Sequence from={0} durationInFrames={BEAT}><Years /></Sequence>
      <Sequence from={BEAT} durationInFrames={BEAT}><CannotSay /></Sequence>
      <Sequence from={BEAT * 2} durationInFrames={BEAT}><Forgotten /></Sequence>
      <Sequence from={BEAT * 3} durationInFrames={BEAT}><Apps /></Sequence>
      <Sequence from={BEAT * 4} durationInFrames={BEAT}><Silence /></Sequence>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};
