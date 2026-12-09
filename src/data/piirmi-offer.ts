import { LAKAART_WHATSAPP, OFFER_ENDS_AR } from './lakaart-offer'

/**
 * The PIIRMI ENGLISH bundle as the funnel (/piirmi-english) sells it. The owner has not set the price yet: while
 * PIIRMI_PRICE_MAD is null the page shows "price on WhatsApp" and no number. Set it here and the page, the sticky
 * bar and the WhatsApp message all follow.
 */
export const PIIRMI_PRICE_MAD: number | null = null
export { OFFER_ENDS_AR }

export const PIIRMI_UNITS = [
  'الروتين الصباحي', 'في المقهى', 'في المطبخ', 'في الحمّام', 'الغسيل والخدمات', 'في المطعم', 'في السوبرماركت',
  'عند الخبّاز', 'في محل الملابس', 'لقاء صديق', 'عند الحلاّق', 'في الصيدلية', 'عند الطبيب', 'في السوق التقليدي',
  'الطاكسي والحافلة والقطار', 'السؤال عن الطريق', 'في الفندق', 'في البنك', 'الهاتف وواتساب',
]

export const PIIRMI_BUNDLE = [
  { id: 'books', title: '3 كتب مطبوعة', text: 'كتاب الطالب (19 وحدة)، وكتاب التمارين، وكتاب المفردات، بالألوان وبالصور.', star: true },
  { id: 'app', title: 'الكتاب التفاعلي', text: 'اضغط أي جملة لتسمعها بنطق واضح، وأجب عن التمارين، وراجع كل موقف.' },
  { id: 'audio', title: 'الصوت في كل صفحة', text: 'رمز QR في رأس الصفحة يفتح صوت الموقف: بطيء ثم عادي، لتكرّر معه.' },
  { id: 'space', title: 'صفحة الطالب للتدريب', text: 'مكانك لتطبّق ما تعلّمته وتتابع تقدّمك موقفًا بعد موقف.' },
] as const

export const piirmiOrderLink = (note = '') =>
  `https://wa.me/${LAKAART_WHATSAPP}?text=${encodeURIComponent(`السلام عليكم، أريد باقة PIIRMI ENGLISH كاملة${PIIRMI_PRICE_MAD ? ` (${PIIRMI_PRICE_MAD} د.م)` : ''}. ${note}`.trim())}`
