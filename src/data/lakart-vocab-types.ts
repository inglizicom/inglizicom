/** The extra vocabulary of one LA KAART unit (see lakart-vocab-1.ts). */
export type KItem = [en: string, ar: string, example?: string]
export interface KUnit {
  /** Six words, each with a sentence. */
  g1: KItem[]
  g2: KItem[]
  g3: KItem[]
  /** More words, drawn only. */
  more: KItem[]
  /** Six useful sentences [en, ar]. */
  talk: [string, string][]
  /** Six questions with their answers [question, answer, questionAr, answerAr]. */
  qa: [string, string, string, string][]
  /** Word partners [en, ar]. */
  partners: [string, string][]
  /** The mistakes Arabic speakers make [wrong, right, why (Arabic)]. */
  mistakes: [string, string, string][]
}
