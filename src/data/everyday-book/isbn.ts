/**
 * The three PIIRMI books' ISBNs and legal-deposit numbers, as the Bibliothèque
 * nationale du Royaume du Maroc assigns them. Leave a field empty until it is
 * assigned: the imprint page then shows a dashed slot and the cover keeps its
 * barcode box empty. An ISBN is written with 13 digits (978… or 979…).
 */
export interface BookIds { isbn: string; deposit: string }
export const BOOK_IDS: Record<'book' | 'vocab' | 'workbook', BookIds> = {
  book: { isbn: '', deposit: '' },
  vocab: { isbn: '', deposit: '' },
  workbook: { isbn: '', deposit: '' },
}

/** 978-9954-123-45-4 style: the 13 digits with hyphens at the usual places (prefix, group, rest, check digit). */
export const prettyIsbn = (isbn: string) => {
  const d = isbn.replace(/\D/g, '')
  return d.length === 13 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7, 12)}-${d.slice(12)}` : isbn
}
/** True when `isbn` is 13 digits with a correct check digit. */
export const isbnOk = (isbn: string) => {
  const d = isbn.replace(/\D/g, '')
  if (d.length !== 13) return false
  const sum = [...d.slice(0, 12)].reduce((t, c, i) => t + Number(c) * (i % 2 ? 3 : 1), 0)
  return (10 - (sum % 10)) % 10 === Number(d[12])
}
