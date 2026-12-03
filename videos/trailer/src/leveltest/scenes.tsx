// leveltest/scenes.tsx — "Level test" in the Light system: the mistake
// (studying at random), the questions it leaves, then the site, the button,
// the 4–5 minute test, the result with its course, and the comment → DM ask.
// Copy on the mock screens is the site's own (src/app/(public)/page.tsx and
// level-test/page.tsx): «اختبر مستواك مجانًا», «16 سؤالاً لكل مستوى»,
// «مستواك في الإنجليزية», «الدورة المناسبة لمستواك».
import React from "react";
import {
  AlertTriangle, ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, Headphones, Heart, HelpCircle, Keyboard, Link2,
  ListChecks, Lock, Mic, Newspaper, PlayCircle, Send, Smartphone, Timer, XCircle,
} from "lucide-react";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { Book } from "../components/Book";
import { LOGO, LogoPart, logoSize } from "../components/brand";
import { Caption, Card, Connector, In, M, Scene, tint } from "../motion/parts";
import { DURATION_S, T, TS } from "./timing";

const SITE = "www.inglizi.com";

/** A browser window card: address bar on top, children as the page. */
const Browser: React.FC<{ at: number; url: string; top?: number; height?: number; children?: React.ReactNode }> =
  ({ at, url, top = 560, height = 900, children }) => {
    const { frame } = useAnim();
    return (
      <In at={at} y={70} style={{ position: "absolute", left: 80, top }}>
        <div style={{ width: 920, height, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, overflow: "hidden" }}>
          <div style={{ height: 110, background: "#F1F3F9", borderBottom: `2px solid ${M.border}`, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", direction: "ltr" }}>
            {["#F26B5B", "#F5BE4F", "#5CC77A"].map((c) => <span key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}
            <div style={{ flex: 1, height: 64, borderRadius: 32, background: "#fff", border: `2px solid ${M.border}`, display: "flex", alignItems: "center", gap: 14, padding: "0 24px" }}>
              <Lock size={28} color={M.muted} strokeWidth={2.4} />
              <span style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 36, color: M.text }}>{url}</span>
              <span style={{ width: 4, height: 38, background: M.blue, opacity: Math.floor(frame / 12) % 2 ? 0 : 1 }} />
            </div>
          </div>
          <div style={{ position: "relative", height: height - 110 }}>{children}</div>
        </div>
      </In>
    );
  };

/* 1 · The mistake --------------------------------------------------------- */
export const LHook: React.FC = () => {
  const { sp, frame } = useAnim();
  const p = sp(T.hook + 0.3, theme.spring.smooth);
  return (
    <Scene end={TS.hook[1]}>
      <Caption text="أصعب حاجة فتعلم *الإنجليزية*" at={T.hook} accent={M.red} size={78} />
      <div style={{ position: "absolute", left: 340, top: 720, opacity: Math.min(1, p * 1.6), transform: `scale(${lerp(0.7, 1, p) * (1 + Math.sin(frame / 14) * 0.015)})` }}>
        <div style={{ width: 400, height: 400, borderRadius: 90, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, display: "grid", placeItems: "center" }}>
          <div style={{ width: 240, height: 240, borderRadius: 64, background: tint(M.red, 0.1), display: "grid", placeItems: "center" }}>
            <AlertTriangle size={150} color={M.red} strokeWidth={2} />
          </div>
        </div>
      </div>
    </Scene>
  );
};

/* 2 · Studying at random: scattered topics, tangled lines ------------------- */
const TOPICS = [
  { Icon: BookOpen, t: "Grammar", x: 110, y: 640, r: -8 }, { Icon: Smartphone, t: "Apps", x: 620, y: 600, r: 7 },
  { Icon: PlayCircle, t: "YouTube", x: 360, y: 860, r: 4 }, { Icon: Headphones, t: "Podcasts", x: 690, y: 1000, r: -6 },
  { Icon: Newspaper, t: "Vocabulary", x: 90, y: 1090, r: 6 }, { Icon: Mic, t: "Speaking", x: 430, y: 1250, r: -5 },
];
export const LRandom: React.FC = () => {
  const { frame, ramp } = useAnim();
  const tangle = ramp(T.random + 0.4, 1.2, theme.ease.inOut);
  return (
    <Scene end={TS.random[1]}>
      <Caption text="تقرا *عشوائي*" at={T.random + 0.05} accent={M.red} size={92} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M250 700 C 900 700, 100 950, 800 1060 S 150 1150, 560 1300 S 900 640, 480 920 S 120 1150, 760 680"
          fill="none" stroke={M.line} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tangle} />
      </svg>
      {TOPICS.map((k, i) => (
        <In key={k.t} at={T.random + 0.1} delay={i * 3} y={30} s={0.8}
          style={{ position: "absolute", left: k.x, top: k.y, transform: `rotate(${k.r + Math.sin((frame + i * 20) / 18) * 3}deg)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 26px", borderRadius: 26, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, direction: "ltr" }}>
            <k.Icon size={42} color={M.muted} strokeWidth={2.2} />
            <span style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 38, color: M.text }}>{k.t}</span>
          </div>
        </In>
      ))}
    </Scene>
  );
};

/* 3 · The questions it leaves --------------------------------------------- */
export const LUnknown: React.FC = () => (
  <Scene end={TS.unknown[1]}>
    <Caption text="وما عارفش..." at={T.unknown + 0.05} size={80} />
    <Card at={T.level} x={130} y={640} w={820} h={170} Icon={HelpCircle} title="شنو هو المستوى ديالك؟" accent={M.blue} />
    <Card at={T.should} x={130} y={860} w={820} h={170} Icon={CheckCircle2} title="شنو خاصك تقرا؟" accent={M.green} />
    <Card at={T.shouldNot} x={130} y={1080} w={820} h={170} Icon={XCircle} title="وشنو ما خاصكش تقرا؟" accent={M.red} />
  </Scene>
);

/* 4 · The platform and its test ------------------------------------------- */
export const LPlatform: React.FC = () => {
  const { sp } = useAnim();
  const { scale, height } = logoSize(560);
  const logo = sp(T.platform + 0.1, theme.spring.smooth);
  return (
    <Scene end={TS.platform[1]}>
      <div style={{ position: "absolute", left: 260, top: 300, width: 560, height, opacity: logo, transform: `translateY(${lerp(30, 0, logo)}px) scale(${lerp(0.94, 1, logo)})` }}>
        <LogoPart region={LOGO.bbox} scale={scale} />
      </div>
      <In at={T.test - 0.1} y={60} style={{ position: "absolute", left: 130, top: 640 }}>
        <div style={{ width: 820, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, padding: "44px 46px", boxSizing: "border-box", direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <div style={{ width: 120, height: 120, borderRadius: 32, background: tint(M.blue, 0.1), display: "grid", placeItems: "center", flex: "none" }}>
              <ClipboardCheck size={68} color={M.blue} strokeWidth={2.1} />
            </div>
            <div>
              <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 60, color: M.text, lineHeight: 1.25 }}>اختبار المستوى</div>
              <div style={{ fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 34, color: M.muted }}>من <span style={{ fontFamily: theme.fonts.en }}>A0</span> حتى <span style={{ fontFamily: theme.fonts.en }}>C1</span></div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 30, padding: "16px 22px", borderRadius: 22, background: M.bg }}>
            <ListChecks size={36} color={M.blue} strokeWidth={2.3} />
            <span style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 34, color: M.text }}>16 سؤالاً لكل مستوى</span>
          </div>
        </div>
      </In>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1130, display: "flex", justifyContent: "center", gap: 24, direction: "rtl" }}>
        {[["ساهل", T.easy], ["بسيط بزاف", T.veryEasy]].map(([t, at]) => (
          <In key={t as string} at={at as number} y={24} s={0.85}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 30px", borderRadius: 999, background: tint(M.green, 0.1) }}>
              <CheckCircle2 size={40} color={M.green} strokeWidth={2.4} />
              <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 46, color: M.green }}>{t}</span>
            </div>
          </In>
        ))}
      </div>
    </Scene>
  );
};

/* 5 · The site: the address types itself, the button appears --------------- */
export const LSite: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const n = Math.round(Math.min(1, Math.max(0, (frame - at(T.typeFrom)) / (at(T.typeTo) - at(T.typeFrom)))) * SITE.length);
  const btn = sp(T.button, theme.spring.smooth);
  const pulse = frame > at(T.button + 0.4) ? 1 + Math.sin((frame - at(T.button)) / 5) * 0.025 : 1;
  return (
    <Scene end={TS.site[1]}>
      <Caption text="دخل لـ *inglizi.com*" at={T.site + 0.05} size={78} />
      <Browser at={T.site + 0.1} url={SITE.slice(0, n)}>
        <div style={{ padding: "60px 56px", direction: "rtl" }}>
          {[0.7, 0.5, 0.85].map((w, i) => <div key={i} style={{ height: 26, width: `${w * 100}%`, borderRadius: 13, background: "#EDF0F7", marginBottom: 22 }} />)}
          <div style={{ marginTop: 60, display: "flex", justifyContent: "center" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 16, padding: "30px 54px", borderRadius: 999, background: "#FFC72C",
              fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 52, color: "#0B1B4D",
              opacity: Math.min(1, btn * 1.6), transform: `scale(${lerp(0.8, 1, btn) * pulse})`, boxShadow: "0 18px 40px -16px rgba(245,158,11,0.8)",
            }}>
              اختبر مستواك مجانًا <ArrowLeft size={44} strokeWidth={2.6} />
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 24, fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 30, color: M.muted, opacity: btn }}>
            مجاني · يتوقف عند مستواك الحقيقي
          </div>
        </div>
      </Browser>
    </Scene>
  );
};

/* 6 · Press it: the test, 4–5 minutes -------------------------------------- */
export const LPress: React.FC = () => {
  const { frame, at, ramp } = useAnim();
  const tap = ramp(T.press, 0.4);
  const ring = ramp(T.minutes, 1.8, theme.ease.inOut);
  return (
    <Scene end={TS.press[1]}>
      <Caption text="ما غاديش ياخد ليك حتى 5 *دقايق*" at={T.minutes - 0.1} size={70} />
      <Browser at={T.press - 0.05} url={`${SITE}/level-test`}>
        <div style={{ padding: "50px 56px", direction: "rtl" }}>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 30, color: M.muted }}>سؤال 3 من 16</div>
          <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 50, color: M.text, direction: "ltr", textAlign: "left", margin: "18px 0 30px" }}>She ___ to work every day.</div>
          {["go", "goes", "going"].map((o, i) => {
            const ok = i === 1 && frame >= at(T.press + 0.9);
            return (
              <In key={o} at={T.press + 0.25} delay={i * 3} y={20}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 18, padding: "20px 26px", marginBottom: 16, borderRadius: 24, direction: "ltr",
                  border: `2px solid ${ok ? M.green : M.border}`, background: ok ? tint(M.green, 0.08) : "#fff",
                  fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 42, color: M.text,
                }}>
                  <span style={{ width: 44, height: 44, borderRadius: 22, border: `3px solid ${ok ? M.green : M.line}`, display: "grid", placeItems: "center" }}>
                    {ok && <CheckCircle2 size={44} color={M.green} strokeWidth={2.4} />}
                  </span>
                  {o}
                </div>
              </In>
            );
          })}
        </div>
      </Browser>
      {/* the tap that started it */}
      {tap > 0 && tap < 1 && <div style={{ position: "absolute", left: 540 - 90, top: 900 - 90, width: 180, height: 180, borderRadius: "50%", border: `6px solid ${M.blue}`, opacity: 1 - tap, transform: `scale(${lerp(0.3, 1.6, tap)})` }} />}
      {/* timer */}
      <In at={T.minutes} y={30} s={0.7} style={{ position: "absolute", left: 360, top: 1330 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 34px", borderRadius: 999, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, direction: "rtl" }}>
          <svg width={70} height={70} viewBox="0 0 70 70">
            <circle cx={35} cy={35} r={28} fill="none" stroke={tint(M.blue, 0.15)} strokeWidth={8} />
            <circle cx={35} cy={35} r={28} fill="none" stroke={M.blue} strokeWidth={8} strokeLinecap="round" pathLength={1}
              strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 35 35)" />
          </svg>
          <Timer size={44} color={M.blue} strokeWidth={2.3} />
          <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 48, color: M.text }}><span style={{ fontFamily: theme.fonts.en, direction: "ltr", unicodeBidi: "isolate" }}>4–5</span> دقايق</span>
        </div>
      </In>
    </Scene>
  );
};

/* 7 · The result and its course ------------------------------------------- */
const LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1"];
export const LResult: React.FC = () => {
  const { frame, ramp } = useAnim();
  const fill = ramp(T.levelShown - 0.3, 0.9, theme.ease.inOut) * 3; // A0, A1, A2 full
  return (
    <Scene end={TS.result[1]}>
      <Caption text="غتعرف *المستوى* ديالك" at={T.result + 0.05} until={T.course - 0.1} size={76} />
      <Caption text="والدورة اللي *كتناسبك*" at={T.course} size={76} />
      <In at={T.result + 0.15} y={60} style={{ position: "absolute", left: 130, top: 520 }}>
        <div style={{ width: 820, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, padding: "40px 46px", boxSizing: "border-box", direction: "rtl" }}>
          <div style={{ fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 34, color: M.muted }}>مستواك في الإنجليزية</div>
          <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 130, color: M.blue, lineHeight: 1.1, opacity: frame >= Math.round(T.levelShown * 30) ? 1 : 0.15 }}>A2</div>
          <div style={{ display: "flex", gap: 10, direction: "ltr", marginTop: 14 }}>
            {LEVELS.map((l, i) => (
              <div key={l} style={{ flex: 1 }}>
                <div style={{ height: 22, borderRadius: 11, background: "#EDF0F7", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${Math.max(0, Math.min(1, fill - i)) * 100}%`, background: M.blue }} />
                </div>
                <div style={{ textAlign: "center", fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 26, color: i <= 2 ? M.text : M.muted, marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </In>
      <Connector at={T.course - 0.2} x1={540} y1={940} x2={540} y2={1040} accent={M.red} dur={0.35} />
      <In at={T.course + 0.1} y={50} style={{ position: "absolute", left: 130, top: 1040 }}>
        <div style={{ width: 820, height: 330, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, display: "flex", direction: "rtl", alignItems: "center", gap: 34, padding: "0 46px", boxSizing: "border-box" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 32, color: "#D99A00" }}>الدورة المناسبة لمستواك</div>
            <div style={{ fontFamily: theme.fonts.en, fontWeight: 900, fontSize: 64, color: M.text, lineHeight: 1.2 }}>VIIZA English</div>
            <div style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 32, color: M.muted }}>Level 3 · A2 → B1</div>
          </div>
          <div style={{ transform: "rotate(-4deg)" }}><Book src="viiza-book" width={170} depth={14} rotY={-14} /></div>
        </div>
      </In>
    </Scene>
  );
};

/* 8 · Can't type it? -------------------------------------------------------- */
export const LCant: React.FC = () => (
  <Scene end={TS.cant[1]}>
    <Caption text="صعيب عليك تكتب *الموقع*؟" at={T.cant + 0.05} size={76} />
    <In at={T.cant + 0.2} y={50} style={{ position: "absolute", left: 230, top: 700 }}>
      <div style={{ width: 620, height: 520, borderRadius: 48, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
        <div style={{ width: 170, height: 170, borderRadius: 46, background: tint(M.blue, 0.1), display: "grid", placeItems: "center" }}>
          <Keyboard size={100} color={M.blue} strokeWidth={2} />
        </div>
        <div style={{ fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 48, color: M.muted, direction: "ltr" }}>{SITE}</div>
      </div>
    </In>
  </Scene>
);

/* 9 · Comment "إنجليزي" → link in DM ---------------------------------------- */
export const LComment: React.FC = () => {
  const { frame, at } = useAnim();
  const WORD = "إنجليزي";
  const typed = Math.round(Math.min(1, Math.max(0, (frame - at(T.word)) / 22)) * WORD.length);
  return (
    <Scene end={DURATION_S + 1}>
      <Caption text="كتب *إنجليزي* فالكومونتير" at={T.comment + 0.05} until={T.dm - 0.1} size={74} />
      <Caption text="ويجيك *الرابط* فالبريفي" at={T.dm + 0.05} size={74} />
      <In at={T.comment + 0.1} y={60} style={{ position: "absolute", left: 100, top: 560 }}>
        <div style={{ width: 880, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, padding: "34px 38px", boxSizing: "border-box", direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 84, height: 84, borderRadius: 42, background: tint(M.blue, 0.15), flex: "none" }} />
            <div style={{ flex: 1, padding: "20px 28px", borderRadius: 30, background: M.bg, fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 52, color: M.text, minHeight: 70 }}>
              {WORD.slice(0, typed)}<span style={{ display: "inline-block", width: 4, height: 50, background: M.blue, marginRight: 4, verticalAlign: "middle", opacity: typed < WORD.length && Math.floor(frame / 10) % 2 ? 1 : 0 }} />
            </div>
            <Heart size={48} color={frame > at(T.word + 1) ? M.red : M.line} fill={frame > at(T.word + 1) ? M.red : "none"} strokeWidth={2.2} />
          </div>
          <div style={{ display: "flex", gap: 30, marginTop: 18, marginRight: 104, fontFamily: theme.fonts.ar, fontWeight: 700, fontSize: 28, color: M.muted }}>
            <span>رد</span><span>دابا</span>
          </div>
        </div>
      </In>
      <Connector at={T.dm - 0.15} x1={540} y1={850} x2={540} y2={960} accent={M.blue} dur={0.35} />
      <In at={T.dm + 0.15} y={50} style={{ position: "absolute", left: 100, top: 960 }}>
        <div style={{ width: 880, borderRadius: 40, background: M.card, border: `2px solid ${M.border}`, boxShadow: M.shadow, padding: "34px 38px", boxSizing: "border-box", direction: "rtl" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: theme.fonts.ar, fontWeight: 800, fontSize: 36, color: M.muted }}>
            <Send size={40} color={M.blue} strokeWidth={2.3} /> رسالة جديدة
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 22, padding: "22px 28px", borderRadius: 28, background: tint(M.blue, 0.08) }}>
            <div style={{ width: 80, height: 80, borderRadius: 22, background: M.blue, display: "grid", placeItems: "center", flex: "none" }}>
              <Link2 size={46} color="#fff" strokeWidth={2.4} />
            </div>
            <div>
              <div style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 44, color: M.text }}>اختبر مستواك مجانًا</div>
              <div style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 30, color: M.blue, direction: "ltr", textAlign: "right" }}>inglizi.com/level-test</div>
            </div>
          </div>
        </div>
      </In>
    </Scene>
  );
};

export const LT_SCENES: [readonly [number, number], React.FC][] = [
  [TS.hook, LHook], [TS.random, LRandom], [TS.unknown, LUnknown], [TS.platform, LPlatform], [TS.site, LSite],
  [TS.press, LPress], [TS.result, LResult], [TS.cant, LCant], [TS.comment, LComment],
];
