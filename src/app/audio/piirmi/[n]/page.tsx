import { notFound } from 'next/navigation'
import { EVERYDAY_UNITS } from '@/data/everyday-book'
import { piirmiSections } from '@/data/piirmi-audio'
import { AudioShell, SectionList, flatten } from '../../_shell'

/** /audio/piirmi/7 — the audio of a unit of PIIRMI English (student's book); the QR code on the unit's printed pages opens it. */

export function generateStaticParams() { return EVERYDAY_UNITS.map(u => ({ n: String(u.n) })) }
export const dynamicParams = false

export default function PiirmiAudio({ params }: { params: { n: string } }) {
  const n = Number(params.n)
  const unit = EVERYDAY_UNITS.find(u => u.n === n)
  if (!unit) notFound()
  const sections = piirmiSections(n)
  const { clips, starts } = flatten(sections, `PIIRMI › Student's Book › Unit ${n}`)
  return (
    <AudioShell crumbs={['PIIRMI English', "Student's Book", `Unit ${n}`]} title={`Unit ${n}: ${unit.titleEn}`}
      here={{ shelf: 'piirmi', lesson: n }} sections={sections.map(s => s.title)} clips={clips}>
      <SectionList sections={sections} starts={starts} />
    </AudioShell>
  )
}
