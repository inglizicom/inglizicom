'use client'

/* The founder's printed books in one place: the pages that lay out each book,
   card set and cover for print. The menu links here instead of listing all
   twelve. */

import Link from 'next/link'
import { useIsAdminDomain } from '@/lib/use-crm-path'

// The series books by level, under the series names (level2-* are VIIZA, the everyday books PIIRMI).
const SERIES: { name: string; pages: [path: string, title: string][] }[] = [
  { name: 'English Shortcut', pages: [['/shortcut-book', 'كتيبات 30 يوما']] },
  { name: 'LA KAART', pages: [['/level1-book', 'كتاب الطالب'], ['/level1-vocab', 'المفردات'], ['/level1-wordbook', 'المفردات المصوّرة'], ['/level1-workbook', 'التمارين'], ['/level1-cards', 'بطاقات اللعب']] },
  { name: 'PIIRMI', pages: [['/everyday-book', 'كتاب الطالب'], ['/vocab-book', 'المفردات'], ['/piirmi-wordbook', 'المفردات المصوّرة'], ['/piirmi-workbook', 'التمارين']] },
  { name: 'MOSSAFIR', pages: [['/viiza-speaking', 'كتاب الطالب']] },
  { name: 'VIIZA', pages: [['/level2-book', 'كتاب الطالب'], ['/level2-workbook', 'التمارين'], ['/level2-vocab', 'الكلمات والمحادثات']] },
  { name: 'أخرى', pages: [['/games', 'دفتر التمارين'], ['/bac-pack', 'حقيبة الباك'], ['/covers', 'الأغلفة']] },
]

export default function BooksHubPage() {
  const adminDomain = useIsAdminDomain()
  return (
    <div className="px-4 lg:px-8 py-6 max-w-[1000px] mx-auto space-y-5">
      {SERIES.map(s => (
        <section key={s.name} aria-label={s.name}>
          <h2 className="text-[16px] font-black text-zinc-900 border-b-2 border-black pb-1.5 mb-3" dir="auto">{s.name}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {s.pages.map(([path, title]) => (
              <Link key={path} href={adminDomain ? path : `/admin${path}`}
                className="block bg-white border border-zinc-200 rounded-2xl px-4 py-3.5 text-[13.5px] font-bold text-zinc-800 hover:border-yellow-400">
                {title}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
