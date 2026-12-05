import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StickyCTA from '@/components/StickyCTA'
import SubscribeHost from '@/components/SubscribeHost'
import RevealOnScroll from '@/components/site/RevealOnScroll'
import { Analytics } from '@vercel/analytics/react'

/* One action at a time: the header's gold button and, on the phone, one
   bottom bar (StickyCTA). The chatbot lives on /faq and /contact only —
   site-wide it covered content and popped up uninvited. */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-theme">
      <Analytics />
      {/* The books' two faces (.book-face / .book-en in globals.css). */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700;12..96,800&display=swap" />
      <Header />
      {/* clip, not hidden: nothing may widen the page on a phone (an entrance
          animation starting 40px to the side made browsers zoom the whole
          page out), and sticky children keep working. */}
      <main className="overflow-x-clip">{children}</main>
      <Footer />
      <StickyCTA />
      <SubscribeHost />
      <RevealOnScroll />
    </div>
  )
}
