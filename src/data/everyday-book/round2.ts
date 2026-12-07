/**
 * Round two of the PIIRMI units (generated content in round2-data.ts): a new
 * conversation per unit (same speakers, setting and first line, so its scene
 * picture still fits), four more vocabulary words and six more extra words,
 * and the reading-check page: True or False with a justification, and what
 * some words of the text refer to.
 */
export interface Round2 {
  talk: string[]
  /** [picture, English, Arabic] */
  vocabAdd: [string, string, string][]
  extraAdd: [string, string, string][]
  /** [statement, true or false, justification from the text] */
  tf: [string, boolean, string][]
  /** [the words as they appear in the text, what they refer to] */
  refs: [string, string][]
}
