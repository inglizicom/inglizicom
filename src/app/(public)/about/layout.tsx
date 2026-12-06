import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'من نحن — الأستاذ حمزة القصراوي',
  description:
    'قصة إنجليزي.كوم ومنهج الأستاذ حمزة القصراوي في تعليم الإنجليزية بالمحادثة والنطق بدل الحفظ والقواعد — مع أكثر من 3000 طالب من المغرب ومغاربة العالم.',
  alternates: { canonical: 'https://www.inglizi.com/about' },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
