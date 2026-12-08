import { notFound } from 'next/navigation'
import { EVERYDAY_UNITS } from '@/data/everyday-book'
import { piirmiVocabSections } from '@/data/piirmi-audio'
import { AudioShell, SectionList, flatten } from '../../_shell'

/** /audio/piirmi-vocab/7 — the audio of a unit of PIIRMI English (vocabulary book); the QR code on the unit's printed pages opens it. */

export function generateStaticParams() { return EVERYDAY_UNITS.map(u => ({ n: String(u.n) })) }
export const dynamicParams = false

export default function PiirmiAudio({ params }: { params: { n: string } }) {
  const n = Number(params.n)
  const unit = EVERYDAY_UNITS.find(u => u.n === n)
  if (!unit) notFound()
  const sections = piirmiVocabSections(n)
  const { clips, starts } = flatten(sections, `PIIRMI › Vocabulary book › Unit ${n}`)
  return (
    <AudioShell crumbs={['PIIRMI English', "Vocabulary book", `Unit ${n}`]} title={`Unit ${n}: ${unit.titleEn}`}
      here={{ shelf: 'piirmiVocab', lesson: n }} sections={sections.map(s => s.title)} clips={clips}>
      <SectionList sections={sections} starts={starts} />
    </AudioShell>
  )
}
