/**
 * The shape of the whole Student's Book (docs/viiza-new-edition-index.md):
 * six parts of four units, each part closed by a review.
 */

/** The book's name, temporary until the owner settles it: change it here. */
export const NAME = 'MOSSAFIR'

export interface Part { n: number; title: string; titleAr: string; about: string; units: number[] }

export const PARTS: Part[] = [
  { n: 1, title: 'Getting to know people', titleAr: 'التعرف على الناس', about: 'تبدأ حديثا وتنهيه بلطف، وتصف الناس، وتحكي ماضيك وقصصك.', units: [1, 2, 3, 4] },
  { n: 2, title: 'What do you think?', titleAr: 'ما رأيك؟', about: 'تقول رأيك، وتقاطع بأدب، وتفاضل بين الأشياء، وتقنع غيرك.', units: [5, 6, 7, 8] },
  { n: 3, title: 'Making plans', titleAr: 'التخطيط', about: 'تدعو وتعتذر عن الدعوة، وتتحدث عن خططك وتوقعاتك وتجاربك.', units: [9, 10, 11, 12] },
  { n: 4, title: 'Rules and requests', titleAr: 'القواعد والطلبات', about: 'تستأذن، وتتحدث عن الواجبات والممنوعات، وتطلب المساعدة، وتذكر غيرك.', units: [13, 14, 15, 16] },
  { n: 5, title: 'Feelings', titleAr: 'المشاعر', about: 'تهنئ وتجامل، وتواسي، وتنصح، وتحذر.', units: [17, 18, 19, 20] },
  { n: 6, title: 'When there is a problem', titleAr: 'عند حدوث مشكلة', about: 'تعتذر، وتشتكي بأدب، وتحل الخلاف، وتتحدث عما تندم عليه.', units: [21, 22, 23, 24] },
]

/** Printed page numbers: four front pages, then each part's opener, four ten-page units and a two-page review. */
export const FRONT_PAGES = 4
export const UNIT_PAGES = 10
export const PART_PAGES = 1 + 4 * UNIT_PAGES + 2
export const partFirstPage = (part: number) => FRONT_PAGES + (part - 1) * PART_PAGES + 1
export function unitFirstPage(n: number): number {
  const p = PARTS.find(x => x.units.includes(n))!
  return partFirstPage(p.n) + 1 + p.units.indexOf(n) * UNIT_PAGES
}
