'use client'

/* VideosTab — every lesson video of the course as pictures, unit by unit, so a
   student can find and rewatch one without walking the path. */

import { Play, Lock, Check } from 'lucide-react'
import type { PortalCourse, PortalLesson } from '@/lib/student-portal'
import { ytId, Empty } from '../_shared'
import { Head } from '../_style'

export interface VideosTabProps {
  course: PortalCourse | undefined
  isUnlocked: (l: PortalLesson) => boolean
  onOpenLesson: (l: PortalLesson, url?: string | null) => void
}

export default function VideosTab({ course, isUnlocked, onOpenLesson }: VideosTabProps) {
  const units = (course?.modules ?? []).map((m, i) => ({ m, n: i + 1, videos: m.lessons.filter(l => l.video_url) })).filter(u => u.videos.length > 0)
  if (units.length === 0) return <Empty text="لا توجد فيديوهات في هذه الدورة بعد" />
  return (
    <div className="space-y-6">
      {units.map(({ m, n, videos }) => (
        <section key={m.id}>
          <Head ar={m.title} en={`Unit ${n}`} />
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5">
            {videos.map(l => {
              const open = isUnlocked(l)
              const id = ytId(l.video_url)
              return (
                <button key={l.id} disabled={!open} onClick={() => onOpenLesson(l, l.video_url)} className="text-right bg-white border border-[#E2DACB] enabled:hover:border-[#0F1240] transition-colors">
                  <span className="relative block aspect-video bg-[#0F1240]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {id && <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" className={`w-full h-full object-contain ${open ? '' : 'opacity-30'}`} />}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-9 h-9 flex items-center justify-center bg-[#0F1240]/85 text-white">{open ? <Play size={16} fill="currentColor" /> : <Lock size={15} />}</span>
                    </span>
                    {l.status === 'completed' && <span className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center bg-[#0E6B4E] text-white"><Check size={13} strokeWidth={3} /></span>}
                  </span>
                  <span className="block p-2.5 text-[13px] font-bold text-[#0F1240] leading-snug break-words">{l.title}</span>
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
