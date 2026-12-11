/** What the upload of a recording may be (no imports, so it is tested alone): its kinds and its file types. */

export const KINDS = ['talk', 'speech'] as const
export type VideoKind = (typeof KINDS)[number]

/** A recorder's type ("video/webm;codecs=vp9,opus") as the bucket knows it, with its file extension. */
export function mimeOf(raw: unknown): { type: string; ext: string } | null {
  const base = String(raw ?? '').split(';')[0].trim().toLowerCase()
  const known: Record<string, string> = { 'video/webm': 'webm', 'video/mp4': 'mp4', 'video/quicktime': 'mov', 'audio/webm': 'webm', 'audio/mp4': 'm4a' }
  return known[base] ? { type: base, ext: known[base] } : null
}

export const isKind = (k: unknown): k is VideoKind => (KINDS as readonly string[]).includes(String(k))
