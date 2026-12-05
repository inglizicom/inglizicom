'use client'

/* HomeTab — the student space's front page, kept short on purpose: what to do
   now (the next lesson, or the step that opens the next unit), the next live
   class, today's tasks, a few minutes of games, the streak and coins, and the
   printed books. Reports and lists live in their own tabs.
   The page owns all state and data; this file only draws the tab. */

import {
  Play, Video, FileText, PenLine, HelpCircle, ChevronLeft, Flame, Coins, Award, Lock, Send, CalendarDays,
  CheckCircle2, Brain, Puzzle, Languages, Layers, BookOpen, ListChecks, FolderOpen, TrendingUp, Download,
  ExternalLink, MessageSquareText, type LucideIcon,
} from 'lucide-react'
import Image from 'next/image'
import { logActivity, type PortalCourse, type PortalLesson, type PortalModule, type BoardTask } from '@/lib/student-portal'
import type { StudentCert } from '@/lib/certificates'
import { resourceUrl, type Certificate, type CourseResource, type ProgressMeta, type UnitSubmission, type StudentNotification } from '@/lib/lms'
import type { CoinSummary } from '@/lib/gamification'
import { sessionsSplit, type StudentDashboard } from '@/lib/student-dashboard'
import MyTeachersCard from '@/components/student/MyTeachersCard'
import { BOOK_LEVELS } from '@/data/books'

import { ytId, type Tab } from '../_shared'
import { Head, BOX, BTN_SAFFRON, BTN_NAVY } from '../_style'

import type { StudentExam } from '@/lib/student-portal'

export interface HomeTabProps {
  boardTasks: BoardTask[]
  cert: Certificate | null
  coins: CoinSummary | null
  course: PortalCourse | undefined
  coursePct: number
  currentModule: PortalModule | undefined
  dash: StudentDashboard | null | undefined
  demo: boolean
  examOk: (id: string) => boolean
  firstName: string
  fmtDate: (ms: number) => string
  goTab: (t: Tab) => void
  meta: ProgressMeta | null
  modProg: (m: PortalModule) => { t: number; d: number; pct: number }
  myCerts: StudentCert[]
  nextExam: StudentExam | undefined
  notifs: StudentNotification[]
  onCompleteLesson: (l: PortalLesson) => Promise<void>
  onOpenLesson: (l: PortalLesson, url?: string | null) => Promise<void>
  resources: CourseResource[]
  reviewedModules: Set<string>
  s: { admin_message: string | null; teacher_name: string | null; current_level: string | null }
  sched: { courseEnd: number; unitEnd: number; allDone: boolean; daysLeftCourse: number; daysLeftUnit: number } | null
  setExamUnit: (u: { id: string; title: string } | null) => void
  setPractice: (k: 'sentence' | 'translation') => void
  setQuizLesson: (l: PortalLesson) => void
  setShowExam: (v: boolean) => void
  setSubmitUnit: (u: { id: string; title: string } | null) => void
  setVocabOpen: (v: boolean) => void
  streak: number
  submissions: UnitSubmission[]
  today: { lesson: PortalLesson; m: PortalModule; mi: number } | undefined
  token: string
  wordsDue: number
}

const when = (iso: string) => new Date(iso).toLocaleString('ar-MA', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

export default function HomeTab({
  boardTasks, cert, coins, course, coursePct, currentModule, dash, demo, examOk, firstName, fmtDate, goTab, meta, modProg,
  myCerts, nextExam, notifs, onCompleteLesson, onOpenLesson, resources, reviewedModules, s, sched, setExamUnit, setPractice,
  setQuizLesson, setShowExam, setSubmitUnit, setVocabOpen, streak, submissions, today, token, wordsDue,
}: HomeTabProps) {
  const open = today ? () => onOpenLesson(today.lesson, today.lesson.video_url || today.lesson.exercise_url || today.lesson.file_url) : undefined
  const unit = today?.m ?? currentModule
  const p = unit ? modProg(unit) : null
  const video = ytId(today?.lesson.video_url)
  const next = dash ? sessionsSplit(dash).upcoming[0] : undefined
  const correction = notifs.some(n => n.type === 'correction' && !n.is_read)
  const openTasks = boardTasks.filter(t => t.status !== 'done')
  // the unit is finished but something still stands between the student and the next one
  const gate = currentModule && modProg(currentModule).pct >= 100 && !reviewedModules.has(currentModule.id) ? currentModule : null
  const sent = gate ? submissions.some(x => x.module_id === gate.id) : false
  const courseDone = !!meta && meta.total_units > 0 && meta.completed_units >= meta.total_units
  const examOpen = courseDone || !!cert

  const tasks: { key: string; icon: LucideIcon; title: string; meta: string; on: () => void }[] = []
  if (today) {
    const l = today.lesson
    if (l.video_url) tasks.push({ key: 'video', icon: Video, title: 'شاهد الفيديو', meta: l.title, on: () => onOpenLesson(l, l.video_url) })
    if (l.file_url) tasks.push({ key: 'file', icon: FileText, title: 'اقرأ ملف الدرس', meta: l.title, on: () => onOpenLesson(l, l.file_url) })
    if (l.exercise_url) tasks.push({ key: 'ex', icon: PenLine, title: 'أكمل التمرين', meta: l.title, on: () => onOpenLesson(l, l.exercise_url) })
    if (l.has_quiz) tasks.push({ key: 'quiz', icon: HelpCircle, title: 'الاختبار القصير', meta: l.title, on: () => setQuizLesson(l) })
    if (!l.video_url && !l.file_url && !l.exercise_url && !l.has_quiz) tasks.push({ key: 'done', icon: CheckCircle2, title: 'أنهيت هذا الدرس', meta: l.title, on: () => onCompleteLesson(l) })
  }
  for (const t of openTasks.slice(0, 2)) tasks.push({ key: t.id, icon: ListChecks, title: t.title, meta: 'مهمة من الفريق', on: () => goTab('tasks') })

  const games: { icon: LucideIcon; title: string; sub: string; on: () => void }[] = [
    { icon: Layers, title: 'راجع كلماتك', sub: wordsDue > 0 ? `${wordsDue} للمراجعة` : 'كلمات جديدة', on: () => goTab('games') },
    { icon: Brain, title: 'مفردات دورتك', sub: 'جولة سريعة', on: () => setVocabOpen(true) },
    { icon: Puzzle, title: 'بناء الجمل', sub: 'رتّب الكلمات', on: () => setPractice('sentence') },
    { icon: Languages, title: 'ترجم الجمل', sub: 'عربي ← إنجليزي', on: () => setPractice('translation') },
  ]

  const links: { tab: Tab; icon: LucideIcon; title: string }[] = [
    { tab: 'courses', icon: BookOpen, title: 'دوراتي' },
    { tab: 'tasks', icon: ListChecks, title: 'تماريني' },
    { tab: 'files', icon: FolderOpen, title: 'الملفات' },
    { tab: 'progress', icon: TrendingUp, title: 'تقدّمي' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[22px] font-extrabold text-[#0F1240] leading-tight">مرحبا {firstName}</h1>
          {course && <p className="text-[13px] text-[#4F5373] truncate">{course.title}</p>}
        </div>
        <div className="shrink-0 text-left">
          <div dir="ltr" className="text-[22px] font-extrabold text-[#0F1240] leading-none">{coursePct}%</div>
          <div className="text-[11px] text-[#4F5373]">من الدورة</div>
        </div>
      </div>

      {/* what to do now */}
      <section className="bg-[#0F1240] text-white border-b-4 border-[#A3262A]">
        <div className="sm:flex">
          {video && open && (
            <button onClick={open} aria-label="تشغيل الدرس" className="relative block w-full sm:w-[46%] shrink-0 aspect-video bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${video}/mqdefault.jpg`} alt="" className="w-full h-full object-contain" />
              <span className="absolute inset-0 flex items-center justify-center"><span className="w-12 h-12 flex items-center justify-center bg-[#F2B705] text-[#0F1240]"><Play size={20} fill="currentColor" /></span></span>
            </button>
          )}
          <div className="flex-1 min-w-0 p-5 flex flex-col justify-center">
            {today ? (
              <>
                <div className="text-[12px] font-bold text-[#F2B705]">تابع من حيث توقفت</div>
                <div className="mt-1 text-[20px] font-extrabold leading-snug">{today.lesson.title}</div>
                <div className="mt-0.5 text-[12.5px] text-white/65">{today.m.title}</div>
              </>
            ) : gate ? (
              <>
                <div className="text-[12px] font-bold text-[#F2B705]">بقيت خطوة لفتح الوحدة التالية</div>
                <div className="mt-1 text-[19px] font-extrabold leading-snug">{gate.title}</div>
              </>
            ) : (
              <>
                <div className="text-[19px] font-extrabold leading-snug">{course ? 'أكملت كل الدروس المتاحة' : 'لم تُسجّل في دورة بعد'}</div>
                <div className="mt-0.5 text-[12.5px] text-white/65">{course ? 'راجع كلماتك في الألعاب حتى تُضاف دروس جديدة.' : 'تواصل مع الإدارة لتفعيل دورتك.'}</div>
              </>
            )}
            {p && p.t > 0 && (
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-white/15"><div className="h-full bg-[#F2B705]" style={{ width: `${p.pct}%` }} /></div>
                <span className="text-[11.5px] font-bold text-white/70">{p.d} من {p.t} دروس</span>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {open && <button onClick={open} className={BTN_SAFFRON}><Play size={16} fill="currentColor" /> ابدأ الدرس</button>}
              {!today && gate && !examOk(gate.id) && <button onClick={() => setExamUnit({ id: gate.id, title: gate.title })} className={BTN_SAFFRON}><Award size={16} /> اجتَز اختبار الوحدة</button>}
              {!today && gate && examOk(gate.id) && <button onClick={() => setSubmitUnit({ id: gate.id, title: gate.title })} className={BTN_SAFFRON}><Send size={16} /> {sent ? 'محادثتك قيد التصحيح' : 'أرسل محادثة الوحدة'}</button>}
              {course && <button onClick={() => goTab('path')} className="inline-flex items-center gap-1 px-3 py-3 text-[13px] font-bold text-white/80 hover:text-white">كل الدروس <ChevronLeft size={15} /></button>}
            </div>
            {sched && !sched.allDone && sched.daysLeftUnit > 0 && (
              <div className="mt-2 text-[11.5px] text-white/55">موعد الوحدة الحالية {fmtDate(sched.unitEnd)} · باقي {sched.daysLeftCourse} يوما على نهاية الدورة</div>
            )}
          </div>
        </div>
      </section>

      {correction && (
        <button onClick={() => goTab('path')} className="w-full flex items-center gap-3 bg-[#0E6B4E] text-white p-3.5 text-right">
          <CheckCircle2 size={20} /><span className="flex-1 text-[13.5px] font-extrabold">وصلك تصحيح جديد، اقرأه الآن</span><ChevronLeft size={17} />
        </button>
      )}
      {s.admin_message && (
        <div className={`${BOX} border-r-4 !border-r-[#F2B705] p-3.5 flex gap-3`}>
          <MessageSquareText size={19} className="shrink-0 text-[#0F1240]" />
          <div className="min-w-0"><div className="text-[12px] font-extrabold text-[#A3262A]">رسالة من {s.teacher_name || 'مدرّسك'}</div><p className="text-[13.5px] text-[#0F1240] leading-relaxed">{s.admin_message}</p></div>
        </div>
      )}

      <div className="xl:grid xl:grid-cols-[3fr_2fr] xl:gap-6 space-y-6 xl:space-y-0">
        <div className="space-y-6 min-w-0">
          {next && (
            <section>
              <Head ar="حصتك القادمة" en="Live class" />
              <div className={`${BOX} flex items-center gap-3 p-3.5`}>
                <span className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#A3262A] text-white"><CalendarDays size={20} /></span>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-extrabold text-[#0F1240] truncate">{next.title}</div>
                  <div className="text-[12px] text-[#4F5373]">{when(next.starts_at)}{next.teacher_name ? ` · ${next.teacher_name}` : ''}</div>
                </div>
                {next.meeting_url && <a href={next.meeting_url} target="_blank" rel="noopener noreferrer" className={BTN_NAVY}>انضم</a>}
              </div>
            </section>
          )}

          {tasks.length > 0 && (
            <section>
              <Head ar="مهام اليوم" en="Today" />
              <ul className={`${BOX} divide-y divide-[#E2DACB]`}>
                {tasks.map(t => (
                  <li key={t.key}>
                    <button onClick={t.on} className="w-full flex items-center gap-3 p-3.5 text-right hover:bg-[#F5EEE3]/60">
                      <t.icon size={19} className="shrink-0 text-[#A3262A]" />
                      <span className="min-w-0 flex-1"><span className="block text-[14px] font-extrabold text-[#0F1240]">{t.title}</span><span className="block text-[12px] text-[#4F5373] truncate">{t.meta}</span></span>
                      <ChevronLeft size={17} className="shrink-0 text-[#4F5373]" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <Head ar="العب وراجع" en="Games" action={<button onClick={() => goTab('games')} className="shrink-0 text-[12.5px] font-extrabold text-[#0F1240] flex items-center">كل الألعاب <ChevronLeft size={14} /></button>} />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {games.map(g => (
                <button key={g.title} onClick={g.on} className={`${BOX} p-3 text-right hover:border-[#0F1240] transition-colors`}>
                  <g.icon size={22} className="text-[#A3262A]" />
                  <span className="mt-2 block text-[13.5px] font-extrabold text-[#0F1240]">{g.title}</span>
                  <span className="block text-[11.5px] text-[#4F5373]">{g.sub}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6 min-w-0">
          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => goTab('progress')} className={`${BOX} p-3.5 text-right hover:border-[#0F1240]`}>
              <Flame size={20} className="text-[#A3262A]" />
              <span className="mt-1.5 block text-[24px] font-extrabold text-[#0F1240] leading-none">{streak}</span>
              <span className="block text-[12px] text-[#4F5373]">أيام متتالية</span>
            </button>
            <button onClick={() => goTab('rewards')} className={`${BOX} p-3.5 text-right hover:border-[#0F1240]`}>
              <Coins size={20} className="text-[#A3262A]" />
              <span className="mt-1.5 block text-[24px] font-extrabold text-[#0F1240] leading-none">{coins?.balance ?? 0}</span>
              <span className="block text-[12px] text-[#4F5373]">كوين · {coins?.level ?? 'Bronze'}</span>
            </button>
          </div>

          <section>
            <Head ar="كتبنا المطبوعة" en="Our books" />
            <button onClick={() => goTab('books')} className={`${BOX} block w-full p-3.5 hover:border-[#0F1240]`}>
              <span className="grid grid-cols-3 gap-3">
                {BOOK_LEVELS.map(l => (
                  <span key={l.id} className="relative block aspect-[2481/3509] shadow-md" style={{ background: l.colour }}>
                    <Image src={l.books[0].cover} alt={l.name} fill sizes="130px" className="object-contain" />
                  </span>
                ))}
              </span>
              <span className="mt-3 flex items-center justify-center gap-1 text-[13px] font-extrabold text-[#0F1240]">تصفحها من الداخل واطلب نسختك <ChevronLeft size={15} /></span>
            </button>
          </section>
        </div>
      </div>

      <nav aria-label="روابط التعلم" className="grid grid-cols-4 gap-2">
        {links.map(l => (
          <button key={l.tab} onClick={() => goTab(l.tab)} className={`${BOX} flex flex-col items-center gap-1.5 py-3 hover:border-[#0F1240]`}>
            <l.icon size={19} className="text-[#0F1240]" /><span className="text-[12px] font-bold text-[#0F1240]">{l.title}</span>
          </button>
        ))}
      </nav>

      <div className={`${BOX} divide-y divide-[#E2DACB]`}>
        {resources[0] && (
          <a href={resourceUrl(resources[0].file_path)} target="_blank" rel="noreferrer"
            onClick={() => logActivity(token, 'downloaded_file', 'resource', resources[0].id, resources[0].title)}
            className="flex items-center gap-3 p-3.5">
            <Download size={18} className="text-[#0F1240]" /><span className="flex-1 text-[13.5px] font-extrabold text-[#0F1240]">كتاب الدورة</span><ChevronLeft size={16} className="text-[#4F5373]" />
          </a>
        )}
        {nextExam && (
          <button onClick={() => goTab('progress')} className="w-full flex items-center gap-3 p-3.5 text-right">
            <CalendarDays size={18} className="text-[#0F1240]" />
            <span className="flex-1 min-w-0"><span className="block text-[13.5px] font-extrabold text-[#0F1240] truncate">الامتحان القادم: {nextExam.title}</span>{nextExam.exam_date && <span className="block text-[12px] text-[#4F5373]">{new Date(nextExam.exam_date).toLocaleDateString('ar-MA', { weekday: 'long', day: 'numeric', month: 'long' })}</span>}</span>
            <ChevronLeft size={16} className="text-[#4F5373]" />
          </button>
        )}
        <button onClick={() => setShowExam(true)} className={`w-full flex items-center gap-3 p-3.5 text-right ${examOpen ? 'bg-[#FDF1CC]' : ''}`}>
          {examOpen ? <Award size={18} className="text-[#A3262A]" /> : <Lock size={18} className="text-[#4F5373]" />}
          <span className="flex-1 min-w-0">
            <span className="block text-[13.5px] font-extrabold text-[#0F1240]">{cert ? 'شهادتك جاهزة' : 'الامتحان النهائي'}</span>
            <span className="block text-[12px] text-[#4F5373]">{cert ? `النتيجة ${cert.percent}% · اعرضها واطبعها` : courseDone ? 'اجتَزه واحصل على شهادتك' : `يُفتح بعد إكمال كل الوحدات (${meta?.completed_units ?? 0}/${meta?.total_units ?? '—'})`}</span>
          </span>
          <ChevronLeft size={16} className="text-[#4F5373]" />
        </button>
        {myCerts.map(c => (
          <a key={c.serial} href={`/certificate/${c.serial}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3.5">
            <Award size={18} className="text-[#A3262A]" />
            <span className="flex-1 min-w-0"><span className="block text-[13.5px] font-extrabold text-[#0F1240] truncate">{c.title}</span><span dir="ltr" className="block text-[11px] text-[#4F5373] text-right">{c.serial} · {c.date}</span></span>
            <ExternalLink size={15} className="text-[#4F5373]" />
          </a>
        ))}
      </div>

      {!demo && <MyTeachersCard token={token} />}
    </div>
  )
}
