'use client'

/* Navigation of the student space: five places (home, learning, games, books,
   profile). A side menu on a wide screen, a bottom bar on a phone; the pages
   that belong to one place are listed in a row above its content. */

import { Home, BookOpen, Gamepad2, Library, UserRound, LogOut, type LucideIcon } from 'lucide-react'
import type { Tab } from './_shared'

export interface Section { id: Tab; label: string; icon: LucideIcon; tabs: { id: Tab; label: string; badge?: number }[] }

export function sections(opts: { bac: boolean; openTasks: number }): Section[] {
  return [
    { id: 'home', label: 'الرئيسية', icon: Home, tabs: [{ id: 'home', label: 'الرئيسية' }] },
    { id: 'path', label: 'التعلم', icon: BookOpen, tabs: [
      { id: 'path', label: 'مسار الدروس' },
      { id: 'videos', label: 'كل الفيديوهات' },
      { id: 'tasks', label: 'تماريني', badge: opts.openTasks },
      { id: 'courses', label: 'دوراتي' },
      { id: 'files', label: 'الملفات' },
      { id: 'progress', label: 'تقدّمي' },
      ...(opts.bac ? [{ id: 'bac' as Tab, label: 'الباك' }] : []),
    ] },
    { id: 'games', label: 'الألعاب', icon: Gamepad2, tabs: [{ id: 'games', label: 'ألعاب المفردات' }, { id: 'rewards', label: 'المكافآت' }] },
    { id: 'books', label: 'كتبي', icon: Library, tabs: [{ id: 'books', label: 'كتبي' }] },
    { id: 'profile', label: 'ملفي', icon: UserRound, tabs: [{ id: 'profile', label: 'ملفي' }] },
  ]
}

export const sectionOf = (list: Section[], tab: Tab) => list.find(s => s.tabs.some(t => t.id === tab)) ?? list[0]
const badgeOf = (s: Section) => s.tabs.reduce((n, t) => n + (t.badge ?? 0), 0)

export function SideNav({ list, tab, go, onLogout }: { list: Section[]; tab: Tab; go: (t: Tab) => void; onLogout: () => void }) {
  const here = sectionOf(list, tab).id
  return (
    <aside className="hidden lg:flex fixed inset-y-0 right-0 z-30 w-56 flex-col bg-[#0F1240] text-white">
      <div className="px-5 py-5 border-b border-white/10">
        <div dir="ltr" className="text-[21px] font-extrabold leading-none text-right">INGLIZI<span className="text-[#F2B705]">.</span></div>
        <div className="mt-1.5 text-[12px] font-bold text-white/50">فضاء الطالب</div>
      </div>
      <nav aria-label="القائمة الجانبية" className="flex-1 py-3">
        {list.map(s => (
          <button key={s.id} onClick={() => go(s.id)} aria-current={here === s.id ? 'page' : undefined}
            className={`w-full flex items-center gap-3 px-5 py-3 text-[14px] font-bold border-r-4 transition-colors ${here === s.id ? 'border-[#F2B705] bg-white/10 text-white' : 'border-transparent text-white/60 hover:text-white hover:bg-white/5'}`}>
            <s.icon size={19} /> <span className="flex-1 text-right">{s.label}</span>
            {badgeOf(s) > 0 && <span className="min-w-[18px] bg-[#A3262A] px-1 text-center text-[11px] font-bold">{badgeOf(s)}</span>}
          </button>
        ))}
      </nav>
      <button onClick={onLogout} className="flex items-center gap-3 px-5 py-4 border-t border-white/10 text-[13px] font-bold text-white/60 hover:text-white"><LogOut size={17} /> تسجيل الخروج</button>
    </aside>
  )
}

export function BottomNav({ list, tab, go }: { list: Section[]; tab: Tab; go: (t: Tab) => void }) {
  const here = sectionOf(list, tab).id
  return (
    <nav aria-label="القائمة السفلية" className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-[#0F1240] pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-xl mx-auto flex">
        {list.map(s => { const on = here === s.id; return (
          <button key={s.id} onClick={() => go(s.id)} aria-current={on ? 'page' : undefined} className={`relative flex-1 min-w-0 flex flex-col items-center gap-1 pt-2.5 pb-2 ${on ? 'text-[#0F1240]' : 'text-[#4F5373]/70'}`}>
            {on && <span className="absolute -top-[2px] inset-x-3 h-1 bg-[#A3262A]" />}
            <span className="relative"><s.icon size={22} strokeWidth={on ? 2.4 : 1.9} />
              {badgeOf(s) > 0 && <span className="absolute -top-1.5 -left-2.5 min-w-[15px] h-[15px] bg-[#A3262A] text-white text-[9px] font-bold flex items-center justify-center rounded-full">{badgeOf(s)}</span>}
            </span>
            <span className={`text-[11.5px] ${on ? 'font-extrabold' : 'font-bold'}`}>{s.label}</span>
          </button>
        )})}
      </div>
    </nav>
  )
}

export function SubNav({ list, tab, go }: { list: Section[]; tab: Tab; go: (t: Tab) => void }) {
  const s = sectionOf(list, tab)
  if (s.tabs.length < 2) return null
  return (
    <div role="tablist" aria-label={s.label} className="mb-4 -mx-4 px-4 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {s.tabs.map(t => (
        <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => go(t.id)}
          className={`shrink-0 flex items-center gap-1.5 rounded-[3px] border px-3.5 py-2 text-[13px] font-bold transition-colors ${tab === t.id ? 'bg-[#0F1240] border-[#0F1240] text-white' : 'bg-white border-[#E2DACB] text-[#4F5373] hover:border-[#0F1240]'}`}>
          {t.label}{(t.badge ?? 0) > 0 && <span className="bg-[#A3262A] text-white text-[10px] px-1 min-w-[16px] text-center">{t.badge}</span>}
        </button>
      ))}
    </div>
  )
}
