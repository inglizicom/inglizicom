import general from './general/units.json'

/**
 * MODIIR English: the units of every version (edition) in the book's final structure (docs/MODIIR_SERIES.md). Each
 * version is compiled from videos/trailer/character/business/<version>/units/uNN.txt by `biz.py --v <version> build`
 * into ./<version>/units.json; the same files drive the drawings. Pictures: /books/business/<version>/uNN/<key>.webp with keys v01..v20 (vocabulary), s01..s10 (sentences),
 * q01..q08 (questions), t01..t03 (conversation scenes) and p01..p03 (speech). In sentences **double stars** mark the unit word.
 */
export interface BizWord { en: string; ar: string }
export interface BizSentence { en: string; ar: string }
export interface BizQA { q: string; a: string; qAr: string; aAr: string }
export interface BizScene { cap: string; capAr: string }
export interface BizLine { who: string; role: string; en: string; ar: string }
export interface BizPart { en: string; ar: string }
export interface BizFocus { en: string; ar: string; ex: string; exAr: string }
export interface BizWatch { wrong: string; right: string; ar: string }
export interface BizUnit {
  n: number; titleEn: string; titleAr: string; situation: string; situationAr: string; talkTitle: string; talkTitleAr: string
  vocab: BizWord[]; inUse: BizSentence[]; qa: BizQA[]; scenes: BizScene[]; talk: BizLine[]; parts: BizPart[]
  /** B1 units (24+) have a sixth page, 'Language focus': six useful patterns and four mistakes Arabic speakers make. */
  focus?: BizFocus[]; watch?: BizWatch[]
}
/** Units are five pages each; a unit with a Language focus (B1) has a sixth, so page numbers are cumulative. */
export const bizPages = (u: BizUnit) => (u.focus ? 6 : 5)
export interface BizPartInfo { n: number; en: string; ar: string; level: string; from: number; to: number }
export interface BizVersion {
  /** Folder name under data / pictures / pipeline: 'general', 'sales', ... */
  id: string
  /** The edition line printed with MODIIR: «MODIIR English · <edition>». */
  edition: { en: string; ar: string }
  /** Level range printed on the cover and the footers. */
  levels: string
  units: BizUnit[]
  parts: BizPartInfo[]
  /** The words under the cover title: English line (small caps) and Arabic line; the Arabic blurb on the back cover (two paragraphs). */
  tagline: { en: string; ar: string }
  blurbAr: [string, string]
  /** Back-cover feature grid after the two count lines: [English, Arabic] pairs (four of them). */
  features: [string, string][]
  /** Six drawings for the back-cover strip: [unit, picture key]. */
  strip: [number, string][]
}
/** The parts of V1 General (contents page): which units and which level. */
const GENERAL_PARTS: BizPartInfo[] = [
  { n: 1, en: 'First Steps', ar: 'الخطوات الأولى', level: 'A0', from: 1, to: 5 },
  { n: 2, en: 'Daily Business', ar: 'العمل اليومي', level: 'A1', from: 6, to: 12 },
  { n: 3, en: 'Working Together', ar: 'العمل مع الآخرين', level: 'A1–A2', from: 13, to: 19 },
  { n: 4, en: 'Speaking Up', ar: 'الكلام بثقة', level: 'A2', from: 20, to: 23 },
  { n: 5, en: 'Numbers and Charts', ar: 'الأرقام والرسوم البيانية', level: 'B1', from: 24, to: 28 },
  { n: 6, en: "The Professional's Language", ar: 'لغة المحترف', level: 'B1+', from: 29, to: 36 },
]
/** Add a version: build its units.json, import it here and register it. Nothing else in the code names a version. */
export const BIZ_VERSIONS: Record<string, BizVersion> = {
  general: { id: 'general', edition: { en: 'English for Work', ar: 'الإنجليزية للعمل' }, levels: 'A0 → B1', units: general as unknown as BizUnit[], parts: GENERAL_PARTS,
    tagline: { en: 'ENGLISH FOR WORK · FROM FIRST WORDS TO PRESENTATIONS', ar: 'الإنجليزية لمن يعمل ويدير ويبيع ويقود' },
    blurbAr: [
      "كتاب لمن يعمل ويدير ويبيع: من أول كلمة في التعارف إلى عرض كامل عن نتائج السنة.",
      "كل وحدة تمشي بك من الكلمات إلى الجمل ثم الأسئلة والمحادثة وأخيرًا كلمة من دقيقة تحفظها وتقولها أمام فريقك وزبائنك. في المستوى المتقدم تجد صفحة للأخطاء الشائعة التي يقع فيها المتكلم العربي.",
    ],
    features: [
      ['Real conversations at work', 'محادثات حقيقية في العمل'],
      ['A one-minute speech in each unit', 'كلمة من دقيقة في كل وحدة'],
      ['Charts, pies and year-on-year talk', 'رسوم بيانية ومقارنة بين السنوات'],
      ['Phrasal verbs, people and teams', 'أفعال مركّبة وتعامل مع الناس والفرق'],
    ],
    strip: [[1, 'v01'], [9, 'v05'], [16, 's01'], [24, 'v03'], [29, 'v02'], [35, 'v10']],
  },
}
export const BIZ_DEFAULT_VERSION = 'general'
export const bizVersion = (id?: string | null): BizVersion => BIZ_VERSIONS[id ?? ''] ?? BIZ_VERSIONS[BIZ_DEFAULT_VERSION]
/** First page number of a unit within its version. */
export const bizPageBase = (v: BizVersion, n: number) => v.units.filter(u => u.n < n).reduce((t, u) => t + bizPages(u), 0)
export const bizTotalPages = (v: BizVersion) => v.units.reduce((t, u) => t + bizPages(u), 0)
export const bizPic = (v: BizVersion, n: number, key: string) => `/books/business/${v.id}/u${String(n).padStart(2, '0')}/${key}.webp`
export const bizMatterPic = (v: BizVersion, file: string) => `/books/business/${v.id}/matter/${file}`
export const BIZ_STEPS = [
  { en: 'Read it aloud five times, slowly.', ar: 'اقرأه بصوت مرتفع خمس مرات ببطء.' },
  { en: 'Cover the text. Say each part by heart.', ar: 'غطِّ النص وقل كل فقرة عن ظهر قلب.' },
  { en: 'Record yourself on your phone. Aim for one minute.', ar: 'سجّل صوتك على هاتفك. الهدف دقيقة واحدة.' },
  { en: 'Next class: say it standing, without paper.', ar: 'في الحصة القادمة: قله واقفًا بدون ورقة.' },
]
