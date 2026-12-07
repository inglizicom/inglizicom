import { AR, AR_DISPLAY, HEAD, KAART, KaartTitle, Frame, type BookInfo } from '../level1-book/_blocks'
import { BOOK_IDS, isbnOk, prettyIsbn } from '@/data/everyday-book/isbn'

/**
 * The printed book's opening pages, after the cover and the blank inside
 * cover: the thank-you to the buyer, the imprint (copyright, ISBN, legal
 * deposit) and the honest study roadmap. They carry no page number. Plain
 * <p>/<div> only: the CRM's global heading colours would repaint <h1>–<h3>.
 */

const PAPER = '#F6ECD3'

export function ThankYouPage({ info, filename }: { info: BookInfo; filename: string }) {
  const name = info.buyer.trim()
  const P = 'text-[19px] font-bold leading-[1.85]'
  return (
    <Frame info={info} label="صفحة الشكر" filename={filename}>
      <KaartTitle info={info} en="Thank you" ar="شكرًا لك" />
      <div className="absolute inset-x-[72px] top-[150px] bottom-[96px] flex flex-col justify-center text-center" dir="rtl" style={{ fontFamily: AR, color: KAART.navy }}>
        <p className="text-[27px] font-extrabold leading-tight" style={{ fontFamily: AR_DISPLAY }}>شكرًا من القلب{name ? ` يا ${name}` : ''}</p>
        <p className={`${P} mt-6`}>لأنك اخترت هذا الكتاب، ولأنك وثقت بنا في طريقك إلى المستوى A2.</p>
        <p className={`${P} mt-4`}>كتبته بعد سنوات من تدريس الإنجليزية لآلاف الطلبة المغاربة، وانطلقت فيه من سؤال بسيط: ماذا يحتاج الناس فعلًا أن يقولوا في يومهم؟ في المقهى، وفي الطريق، وعند الطبيب، وفي الفندق، وعلى الهاتف.</p>
        <p className={`${P} mt-4`}>لن أعدك بأنك ستتكلّم بعد أسبوع. لكنني أعدك بشيء صادق: إذا أعطيت هذا الكتاب ربع ساعة كل يوم، وقلتَ الجمل بصوت عالٍ، فستسمع الفرق في أسابيع قليلة.</p>
        <p className={`${P} mt-4`}>أخطئ كثيرًا وتكلّم أكثر: الأخطاء هي الطريق، لا العيب.</p>
        <p className="mt-8 text-[22px] font-extrabold" style={{ fontFamily: AR_DISPLAY }}>{info.teacherAr}</p>
        <div className="mx-auto mt-6 h-[5px] w-[120px]" style={{ background: KAART.mustard }} />
        <p dir="ltr" className="mt-5 text-[15px] font-bold leading-snug" style={{ fontFamily: HEAD, color: '#4A4F78' }}>
          Thank you for choosing this book. Every minute you spend speaking out loud counts.
        </p>
      </div>
      {name && <div className="absolute inset-x-0 bottom-[44px] flex justify-center" dir="rtl" style={{ fontFamily: AR }}>
        <span className="px-5 py-1.5 text-[15px] font-bold" style={{ background: PAPER, color: KAART.navy }}>هذه النسخة خاصة بـ: {name}</span>
      </div>}
    </Frame>
  )
}

/** The page behind the thank-you: copyright, edition, ISBN and legal deposit at its foot. */
export function ImprintPage({ info, filename, which = 'book', title }: { info: BookInfo; filename: string; which?: 'book' | 'vocab' | 'workbook'; title: string }) {
  const ids = BOOK_IDS[which]
  const ok = isbnOk(ids.isbn)
  const year = new Date().getFullYear()
  return (
    <Frame info={info} label="صفحة حقوق النشر" filename={filename}>
      <div className="absolute left-[64px] right-[64px] bottom-[64px] text-[12.5px] leading-[1.65]" dir="ltr" style={{ fontFamily: HEAD, color: KAART.navy }}>
        <div className="h-[3px] w-full" style={{ background: KAART.navy }} />
        <p className="mt-3 text-[15px] font-extrabold">{title}</p>
        <p>© {year} {info.teacher} · Inglizi.com. All rights reserved.</p>
        <p>No part of this book may be copied, photographed, shared or sold, in whole or in part, without the author&apos;s written permission.</p>
        <p className="mt-2">First edition, {year}.</p>
        <p>ISBN: {ok ? <b>{prettyIsbn(ids.isbn)}</b> : <span className="inline-block min-w-[200px] border-b border-dashed" style={{ borderColor: KAART.navy }}>&nbsp;</span>}</p>
        <p>Legal deposit (الإيداع القانوني): {ids.deposit ? <b>{ids.deposit}</b> : <span className="inline-block min-w-[200px] border-b border-dashed" style={{ borderColor: KAART.navy }}>&nbsp;</span>}</p>
        <p className="mt-2">{info.website || 'www.inglizi.com'} · WhatsApp {info.phone}</p>
        <p className="mt-3 text-[12px]" dir="rtl" style={{ fontFamily: AR }}>جميع الحقوق محفوظة. لا يجوز نسخ هذا الكتاب أو تصويره أو مشاركته أو بيعه، كليًا أو جزئيًا، دون إذن كتابي من المؤلف.</p>
      </div>
    </Frame>
  )
}

const ROADS: { no: string; en: string; ar: string; has: string; lacks: string; for_: string }[] = [
  { no: '1', en: 'The book', ar: 'الكتاب',
    has: 'كل الكلمات والعبارات والمحادثات والقراءات والتمارين، ومفتاح الأجوبة. وبمسح الرمز تسمع النطق الصحيح لكل جملة.',
    lacks: 'لا أحد يسمع كلامك ويصحّح لك. لذلك سجّل صوتك على هاتفك وقارنه بالأصل.',
    for_: 'لمن يدرس وحده بانتظام' },
  { no: '2', en: 'Book + interactive', ar: 'الكتاب + المنصة التفاعلية',
    has: 'الوحدات نفسها على الشاشة: تسمع كل سطر، وتتدرّب خطوة بخطوة، وتلعب بالكلمات، وتجمع ملصقًا لكل وحدة، وتراجع بعد كل خمس وحدات. تدخل برمزك من الأكاديمية على inglizi.com/piirmi.',
    lacks: 'التصحيح هنا آلي: يخبرك إن كان جوابك صحيحًا، لكنه لا يسمع نطقك.',
    for_: 'لمن يريد التدرّب أكثر ومتابعة تقدّمه' },
  { no: '3', en: 'Book + interactive + course', ar: 'الكتاب + المنصة + الدورة',
    has: 'أستاذ حقيقي: دروس فيديو تشرح، وحصص كلام مباشرة تتكلّم فيها وتُصحَّح أخطاؤك قبل أن تصير عادة.',
    lacks: 'يتطلّب مواعيد والتزامًا. لا شيء سحري: تحضر وتتكلّم.',
    for_: 'لمن يريد أسرع طريق ونتيجة أضمن' },
]
const DAYS: [string, string, string][] = [
  ['1', 'Vocabulary', 'قل كل كلمة بصوت عالٍ، ثم غطِّ الكلمات وتذكّرها من الصور'],
  ['2', 'In context + expressions', 'غيّر الكلمات في الجملة، ثم غطِّ الأجوبة وجاوب وحدك'],
  ['3', 'Conversation', 'استمع، اقرأ مع شريك، بدّلا الأدوار، ثم مثّلها دون قراءة'],
  ['4', 'Reading + check', 'اقرأ، ثم أجب في صفحة الفهم دون أن تنظر إلى الجواب'],
  ['5', 'Make it yours', 'تكلّم عن حياتك دقيقة واحدة وسجّلها، واكتب جملك'],
  ['6', 'Review', 'أعد الكلمات والعبارات. وفي آخر كل خمس وحدات: المراجعة'],
]

export function RoadmapPage({ info, filename }: { info: BookInfo; filename: string }) {
  return (
    <Frame info={info} label="كيف تدرس الكتاب" filename={filename}>
      <KaartTitle info={info} en="Your study plan" ar="خطة الدراسة" />
      <div className="absolute inset-x-[44px] top-[116px] bottom-[40px] flex flex-col gap-[16px]" style={{ color: KAART.navy }}>
        <div className="px-4 py-2.5" dir="rtl" style={{ background: PAPER, borderInlineStart: `5px solid ${KAART.mustard}`, fontFamily: AR }}>
          <p className="text-[15.5px] font-extrabold leading-snug">الصراحة أولًا: قراءة الكتاب لا تعلّمك الكلام. الكلام يتعلّمه الفم. هذا الكتاب يعطيك الطريق، وصوتك هو الذي يسوق.</p>
          <p dir="ltr" className="mt-0.5 text-[12.5px] font-bold leading-snug" style={{ fontFamily: HEAD, color: '#4A4F78' }}>Honest advice first: reading will not make you speak. The book gives you the road; your voice does the driving.</p>
        </div>

        <div>
          <p className="mb-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.18em]" style={{ fontFamily: HEAD }}>Choose your road · اختر طريقك</p>
          <div className="grid grid-cols-3 gap-2.5">
            {ROADS.map((r, i) => (
              <div key={r.no} className="flex flex-col p-3" style={{ border: `2px solid ${KAART.navy}`, background: i === 2 ? KAART.navy : '#fff', color: i === 2 ? '#fff' : KAART.navy }}>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[15px] font-extrabold" style={{ background: KAART.mustard, color: KAART.navy, fontFamily: HEAD }}>{r.no}</span>
                  <span dir="ltr" className="text-[12.5px] font-extrabold leading-tight" style={{ fontFamily: HEAD }}>{r.en}</span>
                </div>
                <div className="mt-1.5 flex flex-col gap-1.5 text-[13.5px] font-bold leading-[1.55]" dir="rtl" style={{ fontFamily: AR }}>
                  <p className="text-[14px] font-extrabold" style={{ color: i === 2 ? KAART.mustard : KAART.navy }}>{r.ar}</p>
                  <p><b>تحصل على:</b> {r.has}</p>
                  <p style={{ opacity: .85 }}><b>ما ينقصه:</b> {r.lacks}</p>
                  <p className="mt-auto pt-1 text-[12px] font-extrabold" style={{ color: i === 2 ? KAART.mustard : '#8a5a00' }}>{r.for_}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.18em]" style={{ fontFamily: HEAD }}>One unit a week · وحدة في الأسبوع (15 to 30 minutes a day)</p>
          <div className="flex flex-col">
            {DAYS.map(([d, en, ar]) => (
              <div key={d} className="grid items-center gap-2.5 py-[7px]" style={{ gridTemplateColumns: '28px 170px 1fr', borderBottom: '1px solid #E4D7BC' }}>
                <span className="flex h-6 w-6 items-center justify-center text-[12.5px] font-extrabold" style={{ background: KAART.navy, color: '#fff', fontFamily: HEAD }}>{d}</span>
                <span dir="ltr" className="text-[14px] font-extrabold leading-tight" style={{ fontFamily: HEAD }}>Day {d} · {en}</span>
                <span dir="rtl" className="text-[14px] font-bold leading-snug" style={{ fontFamily: AR }}>{ar}</span>
              </div>
            ))}
            <p className="pt-1.5 text-[12px] font-bold" dir="rtl" style={{ fontFamily: AR, color: '#4A4F78' }}>اليوم 7: راحة. إن أردت فاستمع إلى محادثة الوحدة مرة واحدة.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-[13.5px] font-bold leading-[1.6]" dir="rtl" style={{ fontFamily: AR }}>
          <div className="p-3" style={{ background: PAPER }}>
            <p className="text-[13.5px] font-extrabold">كم يستغرق ذلك؟</p>
            <p>وحدة في الأسبوع تعني نحو 19 أسبوعًا، أي أكثر من أربعة أشهر بقليل. وإن أخذت أسبوعين لكل وحدة فلا بأس: المهم ألّا تقفز فوق المراجعات.</p>
          </div>
          <div className="p-3" style={{ background: PAPER }}>
            <p className="text-[13.5px] font-extrabold">كيف أعرف أنني تقدّمت؟</p>
            <p>أنجز كل مراجعة دون النظر إلى الوحدات. أقل من 70 %؟ أعد الوحدات ثم المراجعة بعد يومين. والمقياس الحقيقي: هل تقول جمل الوحدة دون أن تقرأها؟</p>
          </div>
        </div>
      </div>
    </Frame>
  )
}
