/**
 * The student's word box: which words they got right and which still need
 * revising. It is kept in the browser (per access code), so it needs no
 * database change; it does not follow the student to another device.
 */

export interface WordBox { known: string[]; review: string[] }

export const EMPTY_BOX: WordBox = { known: [], review: [] }
const key = (owner: string) => `inglizi.words.${owner}`

/** A right answer moves the word to "known"; a wrong one puts it back to revise. */
export function markWord(box: WordBox, word: string, right: boolean): WordBox {
  const known = box.known.filter(w => w !== word)
  const review = box.review.filter(w => w !== word)
  return right ? { known: [...known, word], review } : { known, review: [...review, word] }
}

export function loadWordBox(owner: string): WordBox {
  try {
    const raw = JSON.parse(localStorage.getItem(key(owner)) || 'null')
    if (Array.isArray(raw?.known) && Array.isArray(raw?.review)) return raw as WordBox
  } catch {}
  return EMPTY_BOX
}

export function saveWordBox(owner: string, box: WordBox) {
  try { localStorage.setItem(key(owner), JSON.stringify(box)) } catch {}
}
