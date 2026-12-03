// real/scenes.tsx — the nine beats of "Books · real". Footage carries the
// emotion (people, places), the 3D covers carry the product; captions say one
// short idea at a time. Everything enters calmly and nothing competes.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useAnim, lerp } from "../anim";
import { theme } from "../theme";
import { Book } from "../components/Book";
import { LOGO, LogoPart, logoSize } from "../components/brand";
import { Backdrop, CARD, Cap, ClipCard, Pill, RC, type Seg } from "./parts";
import { R } from "./timing";

const LEVEL = {
  lakaart: { name: "LA KAART", label: "Level 1 · A0 → A1", colour: "#2B36C9" },
  piirmi: { name: "PIIRMI", label: "Level 2 · A1 → A2", colour: "#0E6B4E" },
  viiza: { name: "VIIZA", label: "Level 3 · A2 → B1", colour: "#A3262A" },
} as const;
type Lv = keyof typeof LEVEL;
const CAP_TOP = 1330;

/** A book that settles onto the card's corner, then floats gently. */
const CornerBook: React.FC<{ id: Lv; at: number }> = ({ id, at }) => {
  const { frame, sp, at: atFrame } = useAnim();
  const p = sp(at, theme.spring.smooth);
  return (
    <div style={{
      position: "absolute", left: CARD.size - 330, top: CARD.size - 470, opacity: Math.min(1, p * 2),
      transform: `translate(${lerp(120, 0, p)}px, ${lerp(80, 0, p) + Math.sin(frame / 28) * 6}px) rotate(${lerp(14, 5, p)}deg)`,
    }}>
      <Book src={`${id}-book`} width={300} depth={22} rotY={lerp(-50, -16, p) + Math.sin(frame / 32) * 4} rotX={3}
        gloss={(frame - atFrame(at) - 10) / 30} />
    </div>
  );
};

const LevelPill: React.FC<{ id: Lv; at: number }> = ({ id, at }) => (
  <div style={{ position: "absolute", left: 30, top: 30 }}>
    <Pill at={at + 0.2} style={{ fontFamily: theme.fonts.en, fontWeight: 700, fontSize: 36, direction: "ltr" }}>
      <span style={{ width: 16, height: 16, borderRadius: 8, background: LEVEL[id].colour, boxShadow: `0 0 0 3px ${RC.text}` }} />
      {LEVEL[id].label}
    </Pill>
  </div>
);

/* 1 · Hook ------------------------------------------------------------- */
const HOOK: Seg[] = [
  { src: "phone", from: R.phone, to: R.headache }, { src: "headache", from: R.headache, to: R.reading },
  { src: "reading", from: R.reading, to: R.cut1 + 0.3 },
];
export const H1: React.FC = () => (
  <AbsoluteFill>
    <Backdrop segs={HOOK} />
    <ClipCard segs={HOOK} at={0} />
    <Cap text="عييتي من *التيليفون*؟" at={0.15} until={R.headache} top={CAP_TOP} />
    <Cap text="وما نفعكش؟" at={R.headache + 0.1} until={R.reading} top={CAP_TOP} />
    <Cap text="رجع *للكتاب*" at={R.reading + 0.15} top={CAP_TOP} />
  </AbsoluteFill>
);

/* 2 · The books -------------------------------------------------------- */
export const H2: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const { scale, height } = logoSize(620);
  const logo = sp(R.brand, theme.spring.smooth);
  return (
    <AbsoluteFill>
      <Backdrop segs={[{ src: "reading", from: R.reading, to: R.cut2 }]} glow="#FFC72C" />
      <Cap text="ها هوما الكتب ديال" at={R.books + 0.1} top={330} size={78} />
      {(["lakaart", "piirmi", "viiza"] as Lv[]).map((id, i) => {
        const p = sp(R.books + 0.2 + i * 0.18, theme.spring.smooth);
        const x = [700, 390, 80][i];
        return (
          <div key={id} style={{
            position: "absolute", left: x, top: 640, opacity: Math.min(1, p * 2), zIndex: i === 1 ? 2 : 1,
            transform: `translateY(${lerp(260, i === 1 ? -30 : 20, p) + Math.sin((frame + i * 20) / 30) * 6}px) rotate(${[6, 0, -6][i]}deg) scale(${i === 1 ? 1.08 : 1})`,
          }}>
            <Book src={`${id}-book`} width={300} depth={22} rotY={[-14, 0, 14][i]} gloss={(frame - at(R.books + 0.6) - i * 6) / 30} />
          </div>
        );
      })}
      <div style={{
        position: "absolute", left: 540 - 310, top: 1250, width: 620, height, opacity: logo,
        transform: `translateY(${lerp(30, 0, logo)}px)`, filter: "invert(1)",
      }}>
        <LogoPart region={LOGO.bbox} scale={scale} />
      </div>
    </AbsoluteFill>
  );
};

/* 3 · Three levels ----------------------------------------------------- */
export const H3: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const lit = [R.zero, (R.zero + R.b1) / 2, R.b1];
  return (
    <AbsoluteFill>
      <Backdrop glow="#2B36C9" />
      <Cap text="3 ديال *المستويات*" at={R.three + 0.05} top={330} size={92} />
      {(["lakaart", "piirmi", "viiza"] as Lv[]).map((id, i) => {
        const p = sp(R.three + 0.2 + i * 0.15, theme.spring.smooth);
        const on = frame >= at(lit[i]);
        const k = sp(lit[i], theme.spring.smooth);
        const x = [730, 410, 90][i];
        return (
          <div key={id} style={{ position: "absolute", left: x, top: 640 - i * 60, opacity: Math.min(1, p * 2), transform: `translateY(${lerp(200, 0, p)}px)` }}>
            <div style={{ transform: `scale(${on ? lerp(0.92, 1.04, k) : 0.92})`, filter: on ? "none" : "grayscale(0.6) brightness(0.55)" }}>
              <Book src={`${id}-book`} width={260} depth={18} rotY={-10} />
            </div>
            <div style={{
              marginTop: 40, textAlign: "center", fontFamily: theme.fonts.en, fontWeight: 800, fontSize: 40, direction: "ltr",
              color: on ? RC.text : RC.dim,
            }}>{LEVEL[id].label.split("· ")[1]}</div>
          </div>
        );
      })}
      {/* progress line under the steps */}
      <div style={{ position: "absolute", left: 120, right: 120, top: 1330, height: 6, borderRadius: 3, background: RC.line }}>
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, borderRadius: 3, background: RC.hero,
          width: `${Math.min(1, Math.max(0, (frame - at(R.zero)) / (at(R.b1) - at(R.zero)))) * 100}%`,
        }} />
      </div>
      <Cap text="من الصفر حتى *B1*" at={R.zero} until={R.fluent} top={1400} size={70} />
      <Cap text="ولا حتى *الطلاقة*" at={R.fluent + 0.05} top={1400} size={70} />
    </AbsoluteFill>
  );
};

/* 4 · LA KAART --------------------------------------------------------- */
const LK: Seg[] = [{ src: "library", from: R.cut3, to: R.cut4 + 0.3 }];
export const H4: React.FC = () => (
  <AbsoluteFill>
    <Backdrop segs={LK} />
    <ClipCard segs={LK} at={R.lk}>
      <LevelPill id="lakaart" at={R.lk} />
      <CornerBook id="lakaart" at={R.lk + 0.4} />
    </ClipCard>
    <Cap text="LA KAART English" at={R.lk + 0.2} until={R.lkZero} top={CAP_TOP} lang="en" size={80} />
    <Cap text="كتبدا من *الصفر*" at={R.lkZero} top={CAP_TOP} />
    <div style={{ position: "absolute", left: 0, right: 0, top: CAP_TOP + 130, display: "flex", justifyContent: "center" }}>
      <Pill at={R.lk19}>19 درس</Pill>
    </div>
  </AbsoluteFill>
);

/* 5 · PIIRMI ----------------------------------------------------------- */
const PR: Seg[] = [
  { src: "alley", from: R.cut4, to: R.market }, { src: "market", from: R.market, to: R.doctor },
  { src: "doctor", from: R.doctor, to: R.bakery }, { src: "bakery", from: R.bakery, to: R.blue },
  { src: "blue", from: R.blue, to: R.cut5 + 0.3 },
];
export const H5: React.FC = () => (
  <AbsoluteFill>
    <Backdrop segs={PR} />
    <ClipCard segs={PR} at={R.pr}>
      <LevelPill id="piirmi" at={R.pr} />
      <CornerBook id="piirmi" at={R.pr + 0.4} />
    </ClipCard>
    <Cap text="PIIRMI English" at={R.pr + 0.2} until={R.daily} top={CAP_TOP} lang="en" size={80} />
    <Cap text="المواقف *اليومية*" at={R.daily} until={R.market} top={CAP_TOP} />
    <Cap text="فالسوق" at={R.market + 0.05} until={R.doctor} top={CAP_TOP} />
    <Cap text="عند الطبيب" at={R.doctor + 0.05} until={R.bakery} top={CAP_TOP} />
    <Cap text="فالخبازة" at={R.bakery + 0.05} until={R.blue} top={CAP_TOP} />
    <Cap text="المواقف *اليومية*" at={R.blue + 0.05} top={CAP_TOP} />
  </AbsoluteFill>
);

/* 6 · VIIZA ------------------------------------------------------------ */
const VZ: Seg[] = [
  { src: "suitcase", from: R.cut5, to: R.checkin }, { src: "checkin", from: R.checkin, to: R.smile },
  { src: "smile", from: R.smile, to: R.plane }, { src: "plane", from: R.plane, to: R.cut6 + 0.3 },
];
export const H6: React.FC = () => {
  const { frame, at, sp } = useAnim();
  const steps: [Lv, number][] = [["lakaart", R.pathLk], ["piirmi", R.pathPr], ["viiza", R.pathVz]];
  return (
    <AbsoluteFill>
      <Backdrop segs={VZ} />
      <ClipCard segs={VZ} at={R.vz}>
        <LevelPill id="viiza" at={R.vz} />
        <CornerBook id="viiza" at={R.vz + 0.4} />
      </ClipCard>
      <Cap text="VIIZA English" at={R.vz + 0.2} until={R.pathLk - 0.15} top={CAP_TOP} lang="en" size={80} />
      {/* the path: three small covers light up as they are named */}
      <div style={{ position: "absolute", left: 0, right: 0, top: CAP_TOP + 10, display: "flex", justifyContent: "center", gap: 26, direction: "rtl",
        opacity: frame >= at(R.pathLk - 0.1) && frame < at(R.speak - 0.1) ? 1 : 0 }}>
        {steps.map(([id, t], i) => {
          const k = sp(t, theme.spring.smooth);
          return (
            <React.Fragment key={id}>
              {i > 0 && <span style={{ alignSelf: "center", color: RC.dim, fontSize: 50, fontFamily: theme.fonts.en, opacity: k }}>←</span>}
              <div style={{ opacity: lerp(0.25, 1, k), transform: `translateY(${lerp(30, 0, k)}px) scale(${lerp(0.9, 1, k)})` }}>
                <Book src={`${id}-book`} width={130} depth={10} rotY={-8} shadow={0.5} />
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <Cap text="كتولي قادر *تهضر*" at={R.speak} until={R.noProblem - 0.05} top={CAP_TOP} />
      <Cap text="بلا *مشاكل*" at={R.noProblem} top={CAP_TOP} />
    </AbsoluteFill>
  );
};

/* 7 · The pack --------------------------------------------------------- */
export const H7: React.FC = () => {
  const { frame, sp } = useAnim();
  const books: [string, string, number, number, number][] = [
    ["lakaart-book", "كتاب الطالب", R.student, 830, 7],
    ["lakaart-workbook", "كتاب التمارين", R.workbook, 540, 0],
    ["lakaart-vocab", "كتاب المفردات", R.vocab, 250, -7],
  ];
  return (
    <AbsoluteFill>
      <Backdrop glow="#2B36C9" />
      <Cap text="كل مستوى فيه" at={R.pack + 0.05} top={330} size={88} />
      {books.map(([src, label, t, x, r], i) => {
        const p = sp(t - 0.15, theme.spring.smooth);
        return (
          <React.Fragment key={src}>
            <div style={{
              position: "absolute", left: lerp(540, x, p) - 140, top: 620, opacity: frame >= Math.round((R.pack + 0.2) * 30) ? 1 : 0, zIndex: i === 1 ? 2 : 1,
              transform: `translateY(${lerp(80, Math.abs(r) * 3, p) + Math.sin((frame + i * 15) / 30) * 5}px) rotate(${lerp(0, r, p)}deg)`,
            }}>
              <Book src={src} width={280} depth={18} rotY={lerp(0, -r * 2, p)} />
            </div>
            <div style={{ position: "absolute", left: x - 145, width: 290, top: 1140, display: "flex", justifyContent: "center" }}>
              <Pill at={t} style={{ fontSize: 32, padding: "8px 20px 12px" }}>{label}</Pill>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

/* 8 · Arabic + audio --------------------------------------------------- */
const SCAN: Seg[] = [{ src: "scan", from: R.sound, to: R.cut8 + 0.3 }];
export const H8: React.FC = () => {
  const { frame, at, sp, ramp } = useAnim();
  const page = sp(R.arabic, theme.spring.smooth);
  const pageOut = ramp(R.sound - 0.2, 0.35, theme.ease.in);
  const q = sp(R.scan, theme.spring.smooth);
  return (
    <AbsoluteFill>
      <Backdrop segs={SCAN} glow={frame < at(R.sound) ? "#2B36C9" : undefined} />
      {/* a real lesson page */}
      <div style={{
        position: "absolute", left: 150, top: 300, width: 780, opacity: Math.min(1, page * 2) * (1 - pageOut),
        transform: `translateY(${lerp(80, 0, page) - 60 * pageOut}px) rotate(${lerp(4, -2, page)}deg) scale(${lerp(0.94, 1, page)})`,
        borderRadius: 14, overflow: "hidden", boxShadow: "0 50px 100px -30px rgba(0,0,0,0.8)", background: "#fff",
      }}>
        <Img src={staticFile("books/lakaart-p03.jpg")} style={{ width: "100%", display: "block" }} />
      </div>
      <Cap text="الشرح *بالعربية*" at={R.arabic + 0.05} until={R.sound - 0.05} top={1430} />
      {frame >= at(R.sound - 0.2) && (
        <ClipCard segs={SCAN} at={R.sound - 0.1}>
          <div style={{
            position: "absolute", right: 40, bottom: 40, width: 200, height: 200, borderRadius: 28, background: "#fff",
            display: "grid", placeItems: "center", opacity: q, transform: `scale(${lerp(0.8, 1, q)})`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          }}>
            <svg width={150} height={150} viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth={1.6} strokeLinecap="round">
              <path d="M3 8V4a1 1 0 0 1 1-1h4M16 3h4a1 1 0 0 1 1 1v4M21 16v4a1 1 0 0 1-1 1h-4M8 21H4a1 1 0 0 1-1-1v-4" />
              <rect x="6.5" y="6.5" width="4" height="4" fill="#111" /><rect x="13.5" y="6.5" width="4" height="4" fill="#111" />
              <rect x="6.5" y="13.5" width="4" height="4" fill="#111" /><path d="M14 14h1.5v1.5M17 17h.5M14 17.5h1" />
            </svg>
            <div style={{ position: "absolute", left: 18, right: 18, height: 4, borderRadius: 2, background: RC.hero, top: `${20 + ((frame % 40) / 40) * 160}px`, opacity: q }} />
          </div>
        </ClipCard>
      )}
      <Cap text="والصوت ديال كل *جملة*" at={R.sound + 0.05} top={CAP_TOP} />
      <div style={{ position: "absolute", left: 0, right: 0, top: CAP_TOP + 130, display: "flex", justifyContent: "center" }}>
        <Pill at={R.scan}>غير بسكان واحد للكود</Pill>
      </div>
    </AbsoluteFill>
  );
};

/* 9 · Call to action --------------------------------------------------- */
export const H9: React.FC = () => {
  const { frame, at, sp, ramp } = useAnim();
  const btn = sp(R.whatsapp - 0.1, theme.spring.smooth);
  const tap = ramp(R.tap - 0.05, 0.4);
  const press = Math.sin(Math.min(1, tap * 1.6) * Math.PI) * (tap < 0.62 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Backdrop segs={[{ src: "reading", from: R.cut8, to: 56 }]} glow="#25D366" />
      <Cap text="واش كتسنى *مازال*؟" at={R.wait + 0.05} until={R.order - 0.05} top={860} size={94} />
      <div>
        {frame >= at(R.order - 0.1) && (["viiza", "piirmi", "lakaart"] as Lv[]).map((id, i) => {
          const p = sp(R.order + i * 0.12, theme.spring.smooth);
          return (
            <div key={id} style={{
              position: "absolute", left: [100, 390, 680][i], top: 560 + (i === 1 ? -30 : 0), opacity: Math.min(1, p * 2), zIndex: i === 1 ? 2 : 1,
              transform: `translateY(${lerp(200, Math.sin((frame + i * 20) / 30) * 6, p)}px) rotate(${[-6, 0, 6][i]}deg)`,
            }}>
              <Book src={`${id}-book`} width={300} depth={22} rotY={[14, 0, -14][i]} />
            </div>
          );
        })}
      </div>
      <Cap text="طلب الكتب ديالك *دابا*" at={R.order + 0.05} top={300} size={86} />
      <div style={{
        position: "absolute", left: 140, right: 140, top: 1150, height: 170, borderRadius: 999, background: RC.whatsapp,
        display: "flex", direction: "rtl", alignItems: "center", justifyContent: "center", gap: 26,
        opacity: Math.min(1, btn * 2), transform: `translateY(${lerp(60, 0, btn)}px) scale(${lerp(0.94, 1, btn) * (1 - press * 0.04)})`,
        boxShadow: `0 30px 70px -20px ${RC.whatsapp}AA`,
      }}>
        <svg width={80} height={80} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
          <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2z" fill="#fff" />
        </svg>
        <span style={{ fontFamily: theme.fonts.ar, fontWeight: 900, fontSize: 72, color: "#fff" }}>عبر الواتساب</span>
      </div>
      <Cap text="0707 90 20 91" at={R.whatsapp + 0.3} top={1360} size={60} lang="en" weight={800} />
      {tap > 0 && tap < 1 && (
        <div style={{
          position: "absolute", left: 790 - 90, top: 1235 - 90, width: 180, height: 180, borderRadius: "50%",
          border: "6px solid #fff", opacity: (1 - tap) * 0.9, transform: `scale(${lerp(0.3, 1.7, tap)})`,
        }} />
      )}
    </AbsoluteFill>
  );
};
