import Link from 'next/link'
import { ArrowLeft, Check, ChevronDown, ShieldCheck } from 'lucide-react'
import SubscribeButton from '@/components/SubscribeButton'
import { WhatsAppIcon } from '@/components/StickyCTA'

/**
 * The public site's building blocks: one section rhythm, one title style, one
 * card, one FAQ list, one closing call. Every marketing page is made of these,
 * so the site reads as one product instead of several.
 *
 * The look is the books' (and the home page's): navy, saffron and red on paper,
 * sharp corners, heavy rules, flat colour. Sections rise in (.ig-reveal);
 * that class lives in globals.css and respects reduced motion.
 */

/** The one action: saffron on a solid navy edge. */
export const CTA_GOLD =
  'inline-flex items-center justify-center gap-2 rounded-sm bg-[#F2B300] hover:bg-[#FFC21A] text-[#0E1240] font-extrabold no-underline ' +
  'shadow-[0_4px_0_0_#8A6400] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#8A6400] active:translate-y-0.5 active:shadow-[0_2px_0_0_#8A6400] transition-all duration-150'

/** The secondary solid button: navy. */
export const BTN_NAVY =
  'inline-flex items-center justify-center gap-2 rounded-sm bg-[#0E1240] hover:bg-[#1A1E55] text-white font-extrabold no-underline ' +
  'shadow-[0_4px_0_0_#A3262A] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#A3262A] active:translate-y-0.5 active:shadow-[0_2px_0_0_#A3262A] transition-all duration-150'

/** A white sheet with a ruled top edge. */
export const CARD =
  'rounded-sm bg-white border border-[#D9D2C3] border-t-4 border-t-[#0E1240] ' +
  'transition-all duration-200 hover:-translate-y-1 hover:border-t-[#F2B300] hover:shadow-[0_18px_34px_-22px_rgba(14,18,64,0.45)]'

/** Icon tile: a navy square with a saffron mark. */
export const ICON_TILE = 'flex items-center justify-center rounded-sm bg-[#0E1240] text-[#F2B300]'

export const fmtMad = (n: number) => `${n.toLocaleString('en-US')} د.م`

export function SectionTitle({ kicker, title, sub, onDark = false }: { kicker?: string; title: string; sub?: string; onDark?: boolean }) {
  return (
    <div className="ig-reveal text-center">
      {kicker && (
        <span className={`inline-flex items-center gap-2 text-[13px] font-extrabold ${onDark ? 'text-[#F2B300]' : 'text-[#A3262A]'}`}>
          <span aria-hidden className="w-6 h-[3px] bg-current" /> {kicker} <span aria-hidden className="w-6 h-[3px] bg-current" />
        </span>
      )}
      <h2 className={`mt-3 text-[26px] sm:text-[36px] font-extrabold leading-[1.4] ${onDark ? 'text-white' : 'text-[#0E1240]'}`}>{title}</h2>
      {sub && <p className={`mt-3 text-[16px] sm:text-[18px] max-w-[40rem] mx-auto leading-relaxed ${onDark ? 'text-white/80' : 'text-[#454B6B]'}`}>{sub}</p>}
    </div>
  )
}

/** The navy ground every page opens on, closed by the books' red rule. */
export function NavyGround({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`relative overflow-hidden bg-[#0E1240] border-b-[6px] border-[#A3262A] text-white ${className}`}>
      <div className="relative h-full">{children}</div>
    </section>
  )
}

/** The top of every page: what this page is, in one sentence, and the one action. */
export function PageHero({ kicker, title, accent, sub, art, artPosition = '50% 50%', children }: {
  kicker: string; title: string; accent?: string; sub: string; art?: string; artPosition?: string; children?: React.ReactNode
}) {
  return (
    <NavyGround className="pt-[96px] sm:pt-[124px] pb-14 sm:pb-20 px-5 sm:px-6">
      <div className={art ? 'max-w-[1160px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center' : 'max-w-[860px] mx-auto'}>
        <div className="text-center">
        <div className="ig-pop inline-flex items-center gap-2 text-[13.5px] font-extrabold text-[#F2B300]">
          <span aria-hidden className="w-6 h-[3px] bg-current" /> {kicker} <span aria-hidden className="w-6 h-[3px] bg-current" />
        </div>
        <h1 className="ig-pop mt-5 text-[30px] leading-[1.45] sm:text-[46px] font-extrabold text-white [animation-delay:80ms]">
          {title}{accent && <span className="block text-[#F2B300]">{accent}</span>}
        </h1>
        <p className="ig-pop mt-5 text-[16.5px] sm:text-[19px] leading-relaxed text-white/80 max-w-[38rem] mx-auto [animation-delay:160ms]">{sub}</p>
        <div className="ig-pop [animation-delay:240ms]">{children}</div>
        </div>
        {art && (
          <div className="ig-pop w-full max-w-[440px] mx-auto [animation-delay:200ms]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art} alt="" className="block w-full aspect-[4/3] object-cover border-4 border-white shadow-[14px_14px_0_0_#F2B300]" style={{ objectPosition: artPosition }} />
          </div>
        )}
      </div>
    </NavyGround>
  )
}

export function Guarantee({ className = '', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <div className={`flex items-center justify-center gap-2 text-[14px] font-semibold ${onDark ? 'text-white/80' : 'text-slate-700'} ${className}`}>
      <ShieldCheck size={18} className={`shrink-0 ${onDark ? 'text-amber-300' : 'text-brand-700'}`} />
      لم تحسّ بالفرق في الأسبوع الأول؟ نعيد لك المبلغ كاملًا.
    </div>
  )
}

export function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map(p => (
        <li key={p} className="flex items-start gap-2.5 text-[14.5px] font-semibold text-slate-800">
          <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-brand-100 text-brand-800 flex items-center justify-center"><Check size={13} strokeWidth={3} /></span> {p}
        </li>
      ))}
    </ul>
  )
}

export function FaqList({ items, moreHref = '/faq' }: { items: { q: string; a: string }[]; moreHref?: string | null }) {
  return (
    <div className="max-w-[760px] mx-auto">
      <div className="space-y-3">
        {items.map(x => (
          <details key={x.q} className="ig-reveal group bg-white border border-[#D9D2C3] border-r-4 border-r-[#0E1240] open:border-r-[#F2B300]">
            <summary className="list-none cursor-pointer flex items-center justify-between gap-4 p-5 font-extrabold text-[15.5px] text-slate-950">
              {x.q}
              <span className="w-8 h-8 shrink-0 rounded-sm bg-slate-100 group-open:bg-brand-700 group-open:text-white text-slate-500 flex items-center justify-center transition-colors">
                <ChevronDown size={17} className="transition-transform duration-300 group-open:rotate-180" />
              </span>
            </summary>
            <p className="px-5 pb-5 -mt-1 text-[15px] leading-relaxed text-slate-700">{x.a}</p>
          </details>
        ))}
      </div>
      {moreHref && (
        <div className="mt-6 text-center">
          <Link href={moreHref} className="inline-flex items-center gap-1.5 text-[14.5px] font-extrabold text-brand-700 no-underline hover:gap-2.5 transition-all">كل الأسئلة الشائعة <ArrowLeft size={15} /></Link>
        </div>
      )}
    </div>
  )
}

/** The closing band: the level test once more, WhatsApp as the quiet alternative. */
export function FinalCall({ title = 'جاهز تبدأ تتكلّم؟', sub, source }: { title?: string; sub?: string; source: string }) {
  return (
    <section className="px-5 sm:px-6 pb-14 sm:pb-20">
      <div className="ig-reveal max-w-[1200px] mx-auto overflow-hidden">
        <NavyGround className="text-center px-6 py-14 sm:py-20">
          <h2 className="text-[28px] sm:text-[40px] font-extrabold leading-[1.4] text-white">{title}</h2>
          <p className="mt-4 text-[16px] sm:text-[18.5px] text-white/80 max-w-[34rem] mx-auto leading-relaxed">
            {sub ?? 'ابدأ باختبار مستواك المجاني: يتوقف عند مستواك الحقيقي، ويقترح عليك من أين تبدأ وما الطريقة الأنسب لك.'}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/level-test" className={`${CTA_GOLD} w-full sm:w-auto text-[17px] px-9 py-4`}>
              اختبر مستواك مجانًا <ArrowLeft size={18} />
            </Link>
            <SubscribeButton source={source}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border-2 border-white/40 hover:border-white hover:bg-white/10 px-6 py-4 text-[15.5px] font-bold text-white transition-colors">
              <WhatsAppIcon size={19} /> أو اسألنا على واتساب
            </SubscribeButton>
          </div>
        </NavyGround>
      </div>
    </section>
  )
}
