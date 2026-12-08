/** The academy's order line (confirmed by the owner, 2026-12-08). */
export const LAKAART_WHATSAPP = '212764189311'
/** The price is open until the last day of December 2026. */
export const OFFER_ENDS = '2026-12-31'
export const OFFER_ENDS_AR = 'حتى 31 دجنبر'

/**
 * The LA KAART bundle as the funnel (/lakaart) sells it: one price, one list. Change the price here and the page,
 * the sticky bar and the WhatsApp message all follow.
 *
 * The bundle is the three printed books, the interactive book, the student practice page and the A0 → A1 video course
 * (sold alone at 750 MAD, plans.ts 'basic'). The price is the academy's choice: 1,670 MAD.
 */
export const LAKAART_PRICE_MAD = 1670
/** What the video course costs on its own (plans.ts 'basic'): shown as a fact in the offer, not as a crossed-out price. */
export const COURSE_ALONE_MAD = 750

export const LAKAART_BUNDLE = [
  { id: 'course', title: 'الدورة: المستوى الأول A0 → A1', text: 'دروس فيديو بخطوات واضحة من الصمت إلى أول كلمة، مع متابعة في مجموعة الطلاب ومجموعة واتساب للممارسة. تُباع وحدها بـ 750 د.م.', star: true },
  { id: 'books', title: '3 كتب مطبوعة', text: 'كتاب الطالب، وكتاب التمارين، وكتاب المفردات، بالألوان وبصورة لكل كلمة.' },
  { id: 'app', title: 'الكتاب التفاعلي', text: 'النسخة الرقمية من الكتاب: اضغط أي جملة لتسمعها، وأجب عن التمارين، والعب.' },
  { id: 'space', title: 'صفحة الطالب للتدريب', text: 'مكانك الخاص لتطبّق ما تعلّمته كل يوم، وتتابع تقدّمك درسًا بعد درس.' },
  { id: 'audio', title: 'الصوت في كل صفحة', text: 'رمز QR في رأس كل صفحة يفتح لك صوت الدرس بنطق واضح، بطيء وعادي.' },
] as const

export const lakaartOrderLink = (note = '') =>
  `https://wa.me/${LAKAART_WHATSAPP}?text=${encodeURIComponent(`السلام عليكم، أريد باقة LA KAART ENGLISH كاملة (${LAKAART_PRICE_MAD} د.م). ${note}`.trim())}`
