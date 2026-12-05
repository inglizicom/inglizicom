import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { COURSES } from '@/data/courses'
import { fetchCourseLessons, groupLessonsIntoSections } from '@/lib/course-lessons-db'
import { fetchCourseMeta } from '@/lib/course-meta-db'
import WatchClient from './WatchClient'

// Force server-render on every request — never statically generated
export const dynamic = 'force-dynamic'
export const revalidate = 0

// Empty override prevents the parent [slug]/generateStaticParams from
// propagating into this sub-route and triggering SSG attempts here
export function generateStaticParams() { return [] }

interface Params {
  params: { slug: string }
}

export function generateMetadata({ params }: Params): Metadata {
  const course = COURSES.find(c => c.slug === params.slug)
  if (!course) return { title: 'الدروس' }
  return {
    title: `دروس ${course.title} | إنجليزي`,
    description: `شاهد دروس كورس ${course.title} المجانية مباشرة — ${course.subtitle}`,
  }
}

const PLACEHOLDER = 'jNQXAC9IVRw'

export default async function WatchPage({ params }: Params) {
  const course = COURSES.find(c => c.slug === params.slug)
  if (!course) notFound()
  // The A0 → A1 preview lives on the course page (FreeLessons).
  if (course.slug === 'a0-a1') redirect('/courses/a0-a1#free-lessons')

  // DB calls wrapped in try-catch so a build-time or network failure
  // falls back gracefully to the static curriculum instead of crashing
  let sections = course!.curriculum
  try {
    const meta = await fetchCourseMeta(params.slug)
    if (meta?.course_type === 'external' && meta.external_url) {
      redirect(meta.external_url)
    }
    const rows = await fetchCourseLessons(params.slug)
    if (rows.length > 0) sections = groupLessonsIntoSections(rows)
  } catch (e) {
    if (String((e as { digest?: string }).digest).startsWith('NEXT_REDIRECT')) throw e
    // fallback to static curriculum — will be correct on next real request
  }

  // A stranger's test clip once stood in for videos not yet recorded: never
  // show it, and without a real free video there is nothing to watch.
  sections = sections.map(s => ({ ...s, lessons: s.lessons.map(l => l.youtubeId === PLACEHOLDER ? { ...l, youtubeId: '', isFree: false } : l) }))
  if (!sections.some(s => s.lessons.some(l => l.isFree && l.youtubeId))) redirect(`/courses/${course!.slug}`)

  return <WatchClient course={course!} sections={sections} />
}
