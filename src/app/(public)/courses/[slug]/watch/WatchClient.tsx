'use client'

/**
 * WatchClient — lesson preview page (redesigned)
 * ------------------------------------------------
 * Brand: charcoal #151313 · yellow #FCCC42 · warm-white #F7F7F5
 * - RTL Arabic layout
 * - Custom video player (no YouTube branding)
 * - Sticky sidebar with lesson list
 * - Conversion bar below player
 * - Locked lesson modal
 */

import { useMemo, useState, useCallback } from 'react'
import Link from 'next/link'
import {
  Lock,
  Play,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  CheckCircle,
  Crown,
  ChevronDown,
  ChevronUp,
  X,
  Star,
} from 'lucide-react'
import type { Course, CurriculumSection } from '@/data/courses'
import CustomVideoPlayer from '@/components/course/CustomVideoPlayer'

// ─── Types ───────────────────────────────────────────────────────────────────

interface Props {
  course: Course
  sections: CurriculumSection[]
}

interface FlatLesson {
  title: string
  duration: string
  youtubeId: string
  isFree: boolean
  sectionTitle: string
  sectionIdx: number
  lessonIdx: number
  globalIdx: number
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function WatchClient({ course, sections }: Props) {
  const flat: FlatLesson[] = useMemo(
    () =>
      sections.flatMap((section, sectionIdx) =>
        section.lessons.map((lesson, lessonIdx) => ({
          ...lesson,
          sectionTitle: section.title,
          sectionIdx,
          lessonIdx,
          globalIdx: 0, // filled below
        })),
      ).map((l, i) => ({ ...l, globalIdx: i })),
    [sections],
  )

  const firstFreeIdx = flat.findIndex(l => l.isFree)
  const [activeIdx, setActiveIdx] = useState(firstFreeIdx >= 0 ? firstFreeIdx : 0)
  const [lockedModal, setLockedModal] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>(
    Object.fromEntries(sections.map((_, i) => [i, true])),
  )

  const active = flat[activeIdx]
  const freeCount = flat.filter(l => l.isFree).length
  const freeWatched = flat.filter((l, i) => l.isFree && i <= activeIdx).length

  const waUrl =
    'https://wa.me/212764189311?text=' +
    encodeURIComponent(`مرحباً، أريد الاشتراك في كورس "${course.title}" للوصول لجميع الدروس`)

  const hasPrev = activeIdx > 0
  const hasNext = activeIdx < flat.length - 1

  const selectLesson = useCallback(
    (idx: number) => {
      if (!flat[idx].isFree) {
        setLockedModal(true)
      } else {
        setActiveIdx(idx)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [flat],
  )

  const toggleSection = (si: number) =>
    setExpandedSections(prev => ({ ...prev, [si]: !prev[si] }))

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen pt-[60px]" style={{ background: '#0E0E0E' }} dir="rtl">
      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <div style={{ background: '#151313', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3 flex items-center justify-between gap-4">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold transition-colors"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#FCCC42')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
          >
            <ArrowRight className="w-4 h-4" />
            العودة للكورس
          </Link>

          {/* Progress pill */}
          <div
            className="hidden sm:flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(252,204,66,0.12)', color: '#FCCC42', border: '1px solid rgba(252,204,66,0.25)' }}
          >
            <Play className="w-3 h-3 fill-current" />
            {freeCount} دروس مجانية · {flat.length} درس إجمالاً
          </div>
        </div>
      </div>

      {/* ── Layout grid ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-0 lg:gap-6 p-4 lg:p-6">

        {/* ── Main column ─────────────────────────────────────────────── */}
        <section className="min-w-0 space-y-5">

          {/* Video player */}
          {active.isFree && active.youtubeId ? (
            <CustomVideoPlayer
              key={active.youtubeId}
              youtubeId={active.youtubeId}
              onEnded={() => hasNext && selectLesson(activeIdx + 1)}
            />
          ) : (
            <LockedOverlay
              waUrl={waUrl}
              courseTitle={course.title}
              onDismiss={() => setLockedModal(false)}
            />
          )}

          {/* Lesson info card */}
          <div
            className="rounded-2xl p-5 lg:p-6"
            style={{ background: '#151313', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {active.sectionTitle}
                </div>
                <h1 className="text-xl lg:text-2xl font-black leading-snug" style={{ color: '#F7F7F5' }}>
                  {active.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  <span className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {active.duration}
                  </span>
                  {active.isFree ? (
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-black px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.25)' }}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      درس مجاني
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-black px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(252,204,66,0.12)', color: '#FCCC42', border: '1px solid rgba(252,204,66,0.25)' }}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      للمشتركين فقط
                    </span>
                  )}
                </div>
              </div>
              {/* Lesson counter badge */}
              <div
                className="flex-shrink-0 text-center px-3 py-2 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <div className="text-2xl font-black" style={{ color: '#FCCC42' }}>
                  {activeIdx + 1}
                </div>
                <div className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  من {flat.length}
                </div>
              </div>
            </div>
          </div>

          {/* ── Conversion bar ──────────────────────────────────────────── */}
          <ConversionBar
            waUrl={waUrl}
            courseTitle={course.title}
            price={course.price}
            currency={course.currency}
            freeCount={freeCount}
            totalCount={flat.length}
          />

          {/* ── Prev / Next navigation ───────────────────────────────── */}
          <div className="flex gap-3">
            <button
              onClick={() => hasPrev && selectLesson(activeIdx - 1)}
              disabled={!hasPrev}
              className="flex-1 inline-flex items-center justify-center gap-2 font-bold py-3.5 px-4 rounded-xl text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                background: '#1C1C1C',
                color: '#F7F7F5',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={e => !e.currentTarget.disabled && (e.currentTarget.style.borderColor = 'rgba(252,204,66,0.3)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
            >
              <ArrowRight className="w-4 h-4" />
              الدرس السابق
            </button>
            <button
              onClick={() => hasNext && selectLesson(activeIdx + 1)}
              disabled={!hasNext}
              className="flex-1 inline-flex items-center justify-center gap-2 font-black py-3.5 px-4 rounded-xl text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:brightness-110 active:scale-95"
              style={{ background: '#FCCC42', color: '#151313' }}
            >
              الدرس التالي
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* ── Sidebar ───────────────────────────────────────────────────── */}
        <aside
          className="rounded-2xl overflow-hidden self-start lg:sticky lg:top-[80px] mt-5 lg:mt-0"
          style={{ background: '#151313', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Header */}
          <div className="p-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="text-xs font-black uppercase tracking-widest mb-1.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
              محتوى الكورس
            </div>
            <h2 className="font-black text-base leading-snug" style={{ color: '#F7F7F5' }}>
              {course.title}
            </h2>
            {/* Progress bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {sections.length} وحدات · {flat.length} درس
                </span>
                <span className="text-xs font-black" style={{ color: '#FCCC42' }}>
                  {freeCount} مجاني
                </span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${(freeCount / flat.length) * 100}%`, background: '#FCCC42' }}
                />
              </div>
            </div>
          </div>

          {/* Lesson list */}
          <div className="max-h-[calc(100vh-380px)] overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#333 transparent' }}>
            {sections.map((section, si) => {
              const sectionLessons = flat.filter(l => l.sectionIdx === si)
              const freeSectionCount = sectionLessons.filter(l => l.isFree).length
              const expanded = expandedSections[si] !== false

              return (
                <div key={si}>
                  {/* Section header — collapsible */}
                  <button
                    className="w-full px-5 py-3 flex items-center justify-between gap-3 transition-colors text-right"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                    onClick={() => toggleSection(si)}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-black tracking-wider text-right" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        {section.title}
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>
                        {sectionLessons.length} درس · {freeSectionCount} مجاني
                      </div>
                    </div>
                    <div className="flex-shrink-0" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {/* Lessons */}
                  {expanded &&
                    section.lessons.map((lesson, li) => {
                      const idx = flat.findIndex(l => l.sectionIdx === si && l.lessonIdx === li)
                      const isActive = idx === activeIdx

                      return (
                        <button
                          key={li}
                          onClick={() => selectLesson(idx)}
                          className="w-full text-right px-5 py-3.5 flex items-center gap-3 transition-all duration-150"
                          style={{
                            borderTop: '1px solid rgba(255,255,255,0.04)',
                            background: isActive ? 'rgba(252,204,66,0.08)' : 'transparent',
                          }}
                          onMouseEnter={e => !isActive && (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                          onMouseLeave={e => !isActive && (e.currentTarget.style.background = 'transparent')}
                        >
                          {/* Icon circle */}
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{
                              background: isActive
                                ? '#FCCC42'
                                : lesson.isFree
                                ? 'rgba(34,197,94,0.1)'
                                : 'rgba(255,255,255,0.05)',
                              border: isActive
                                ? 'none'
                                : lesson.isFree
                                ? '1px solid rgba(34,197,94,0.3)'
                                : '1px solid rgba(255,255,255,0.1)',
                            }}
                          >
                            {lesson.isFree ? (
                              <Play
                                className="w-3.5 h-3.5 fill-current"
                                style={{ color: isActive ? '#151313' : '#22c55e', marginRight: '-1px' }}
                              />
                            ) : (
                              <Lock className="w-3 h-3" style={{ color: 'rgba(255,255,255,0.3)' }} />
                            )}
                          </div>

                          {/* Text */}
                          <div className="flex-1 min-w-0 text-right">
                            <div
                              className="text-sm leading-snug line-clamp-2"
                              style={{
                                color: isActive ? '#F7F7F5' : lesson.isFree ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.35)',
                                fontWeight: isActive ? 700 : 500,
                              }}
                            >
                              {lesson.title}
                            </div>
                            <div className="flex items-center justify-end gap-2 mt-0.5">
                              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                {lesson.duration}
                              </span>
                              {!lesson.isFree && (
                                <span className="text-xs font-black" style={{ color: '#FCCC42' }}>
                                  مدفوع
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                </div>
              )
            })}
          </div>

          {/* CTA footer */}
          <div
            className="p-4 space-y-2.5"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
          >
            <Link
              href="/billing"
              className="flex items-center justify-center gap-2 w-full font-black text-sm py-3.5 rounded-xl transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ background: '#FCCC42', color: '#151313' }}
            >
              <Crown className="w-4 h-4" />
              اشترك الآن لفتح كل الدروس
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full font-bold text-xs py-2.5 rounded-xl transition-all duration-200 hover:brightness-110"
              style={{ background: 'rgba(37,211,102,0.15)', color: '#25d366', border: '1px solid rgba(37,211,102,0.25)' }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              أو تواصل عبر واتساب
            </a>
          </div>
        </aside>
      </div>

      {/* ── Locked modal ──────────────────────────────────────────────────── */}
      {lockedModal && (
        <LockedModal
          waUrl={waUrl}
          courseTitle={course.title}
          onClose={() => setLockedModal(false)}
        />
      )}
    </main>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function ConversionBar({
  waUrl,
  courseTitle,
  price,
  currency,
  freeCount,
  totalCount,
}: {
  waUrl: string
  courseTitle: string
  price: number
  currency: string
  freeCount: number
  totalCount: number
}) {
  return (
    <div
      className="rounded-2xl p-4 lg:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
      style={{
        background: 'linear-gradient(135deg, rgba(252,204,66,0.08) 0%, rgba(252,204,66,0.03) 100%)',
        border: '1px solid rgba(252,204,66,0.2)',
      }}
    >
      <div className="text-center sm:text-right">
        <div className="text-sm font-black" style={{ color: '#F7F7F5' }}>
          شاهدت {freeCount} دروس مجانية
        </div>
        <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
          فتح {totalCount - freeCount} درس متبقي مع الاشتراك في &ldquo;{courseTitle}&rdquo;
        </div>
        <div className="flex items-center gap-1.5 mt-1.5 justify-center sm:justify-start">
          {[1, 2, 3, 4, 5].map(i => (
            <Star key={i} className="w-3.5 h-3.5 fill-current" style={{ color: '#FCCC42' }} />
          ))}
          <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>
            (4.9)
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="text-center">
          <div className="text-2xl font-black" style={{ color: '#FCCC42' }}>
            {price} {currency}
          </div>
          <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>وصول سنوي</div>
        </div>
        <Link
          href="/billing"
          className="inline-flex items-center gap-2 font-black text-sm px-5 py-3 rounded-xl transition-all duration-200 hover:brightness-110 active:scale-95"
          style={{ background: '#FCCC42', color: '#151313' }}
        >
          <Crown className="w-4 h-4" />
          اشترك الآن
        </Link>
      </div>
    </div>
  )
}

function LockedModal({
  waUrl,
  courseTitle,
  onClose,
}: {
  waUrl: string
  courseTitle: string
  onClose: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-md rounded-3xl p-7 shadow-2xl"
        style={{ background: '#151313', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{ color: 'rgba(255,255,255,0.3)' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Lock icon */}
        <div
          className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(252,204,66,0.12)', border: '1px solid rgba(252,204,66,0.25)' }}
        >
          <Lock className="w-7 h-7" style={{ color: '#FCCC42' }} />
        </div>

        <h3 className="text-xl font-black text-center mb-2" style={{ color: '#F7F7F5' }}>
          هذا الدرس للمشتركين فقط
        </h3>
        <p className="text-sm text-center mb-6 leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
          اشترك في كورس &ldquo;{courseTitle}&rdquo; للوصول لجميع الدروس ومتابعة شخصية من الأستاذ
        </p>

        <div className="space-y-2.5">
          <Link
            href="/billing"
            className="flex items-center justify-center gap-2 w-full font-black text-sm py-3.5 rounded-xl transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ background: '#FCCC42', color: '#151313' }}
          >
            <Crown className="w-4 h-4" />
            اشترك الآن
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full font-bold text-sm py-3 rounded-xl transition-all duration-200 hover:brightness-110"
            style={{ background: 'rgba(37,211,102,0.12)', color: '#25d366', border: '1px solid rgba(37,211,102,0.2)' }}
          >
            <MessageCircle className="w-4 h-4" />
            تواصل عبر واتساب
          </a>
        </div>
      </div>
    </div>
  )
}

function LockedOverlay({
  waUrl,
  courseTitle,
}: {
  waUrl: string
  courseTitle: string
  onDismiss: () => void
}) {
  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden flex items-center justify-center"
      style={{ background: '#151313', border: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Blurred background blobs */}
      <div
        className="absolute top-8 right-8 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(252,204,66,0.08)' }}
      />
      <div
        className="absolute bottom-8 left-8 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(37,211,102,0.06)' }}
      />

      <div className="relative text-center px-6 max-w-sm">
        <div
          className="w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(252,204,66,0.12)', border: '1px solid rgba(252,204,66,0.2)' }}
        >
          <Lock className="w-9 h-9" style={{ color: '#FCCC42' }} />
        </div>
        <h3 className="text-2xl font-black mb-3" style={{ color: '#F7F7F5' }}>
          هذا الدرس للمشتركين فقط
        </h3>
        <p className="text-sm mb-7 leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
          اشترك في كورس &ldquo;{courseTitle}&rdquo; للوصول لجميع الدروس
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/billing"
            className="inline-flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-xl transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ background: '#FCCC42', color: '#151313' }}
          >
            <Crown className="w-4 h-4" />
            اشترك الآن
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-200 hover:brightness-110"
            style={{ background: 'rgba(37,211,102,0.15)', color: '#25d366', border: '1px solid rgba(37,211,102,0.2)' }}
          >
            <MessageCircle className="w-4 h-4" />
            واتساب
          </a>
        </div>
      </div>
    </div>
  )
}
