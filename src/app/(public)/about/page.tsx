import { PageHero } from '@/components/site/kit'
import Link from 'next/link'
import { CheckCircle, Users, Globe, Star, Trophy, Heart, Target, Zap, ArrowLeft } from 'lucide-react'

const milestones = [
  {
    year: '2019',
    title: 'بداية الرحلة',
    desc: 'بدأ حمزة رحلته في تعليم الإنجليزية عبر الإنترنت، وكان أول طلابه من دول المغرب العربي.',
    icon: '🌱',
  },
  {
    year: '2020',
    title: '500 طالب',
    desc: 'وصل عدد طلابه إلى 500 طالب من مختلف الدول العربية، وبدأ يطور منهجاً خاصاً به.',
    icon: '📈',
  },
  {
    year: '2022',
    title: 'إطلاق منصة إنجليزي.كوم',
    desc: 'أطلق منصته الخاصة إنجليزي.كوم وبدأ في تقديم برامج تدريبية منظمة ومتكاملة.',
    icon: '🚀',
  },
  {
    year: '2024',
    title: '+2000 طالب حول العالم',
    desc: 'تجاوز عدد طلابه حاجز الـ2000 طالب من أكثر من 15 دولة، مع نسبة رضا تتجاوز 98%.',
    icon: '🌍',
  },
]

const values = [
  {
    icon: Target,
    title: 'التركيز على النتائج',
    desc: 'كل درس مصمم لتحقيق هدف واضح وملموس. لا وقت يُضاع في نظريات لا تُفيد.',
    color: 'bg-blue-50 text-brand-600',
  },
  {
    icon: Heart,
    title: 'دعم كل طالب',
    desc: 'يؤمن حمزة أن كل طالب يستحق الاهتمام الشخصي والتشجيع المستمر.',
    color: 'bg-red-50 text-red-500',
  },
  {
    icon: Zap,
    title: 'التعلم السريع',
    desc: 'منهج مكثف يوفر الوقت ويسرّع التقدم دون المساس بالجودة.',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    icon: Globe,
    title: 'التواصل الحقيقي',
    desc: 'الهدف النهائي هو التواصل الفعلي مع الناس، وليس حفظ قواعد النحو.',
    color: 'bg-green-50 text-green-600',
  },
]

const achievements = [
  { icon: Users,  value: '+2000', label: 'طالب ناجح' },
  { icon: Globe,  value: '+15',   label: 'دولة عربية' },
  { icon: Star,   value: '4.9',   label: 'متوسط التقييم' },
  { icon: Trophy, value: '98%',   label: 'نسبة الرضا' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero kicker="عن المعلم" title="حمزة القصراوي" accent="مدرب التواصل" art="/home/teacher.jpg" artPosition="50% 20%"
        sub="بدأ حمزة رحلته مثلك تماماً — كشخص عادي خائف من التحدث بالإنجليزية. اليوم يساعد آلاف الطلاب على تجاوز هذا الخوف وتحقيق أحلامهم.">
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/20 border border-white/20">
          {achievements.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-[#0E1240] p-4">
              <Icon size={20} className="text-[#F2B300] mb-2 mx-auto" />
              <p className="book-en text-3xl font-extrabold">{value}</p>
              <p className="text-white/65 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* ── Story Section ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block bg-brand-100 text-brand-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              قصته
            </span>
            <h2 className="text-4xl font-black text-gray-900">من أين بدأ الأمر؟</h2>
          </div>

          <div className="prose-like space-y-6">
            {[
              {
                icon: '🌟',
                title: 'البداية',
                text: 'نشأ حمزة في المغرب، وكغيره من الطلاب العرب، تعلم الإنجليزية في المدرسة بطريقة تقليدية تركّز على القواعد والحفظ. النتيجة؟ سنوات من الدراسة دون القدرة على التحدث جملة واحدة بثقة.',
              },
              {
                icon: '💡',
                title: 'الاكتشاف',
                text: 'بعد سنوات من البحث والتجربة، اكتشف حمزة أن سر تعلم اللغة ليس في القواعد المعقدة — بل في التعرض للغة الحية والحديث المستمر. غيّر أسلوبه كلياً وبدأ يتحسن بشكل ملحوظ.',
              },
              {
                icon: '🎯',
                title: 'الرسالة',
                text: 'قرر حمزة أن يشارك ما تعلمه مع غيره. بدأ بتعليم أصدقائه وعائلته، ثم انتقل إلى الإنترنت حيث وصل إلى آلاف الطلاب من مختلف الدول العربية الذين كانوا يعانون من نفس المشكلة.',
              },
              {
                icon: '🏆',
                title: 'الإنجاز',
                text: 'اليوم، يفتخر حمزة بأن طلابه يتحدثون الإنجليزية في مقابلات العمل، يسافرون بثقة، ويتواصلون مع العالم. ليس لأنهم موهوبون — بل لأنهم تعلموا الطريقة الصحيحة.',
              },
            ].map((section) => (
              <div key={section.title} className="bg-gray-50 rounded-2xl p-7 flex gap-5">
                <span className="text-4xl flex-shrink-0">{section.icon}</span>
                <div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{section.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-16 bg-gradient-to-br from-brand-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-4">قيمه وفلسفته في التعليم</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              أسس يؤمن بها حمزة وتحكم كل درس يقدمه.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover text-center">
                <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={26} />
                </div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block bg-orange-100 text-orange-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              رحلته
            </span>
            <h2 className="text-4xl font-black text-gray-900">المحطات الكبرى</h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute right-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-200 to-brand-50 hidden sm:block" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-6 items-start">
                  {/* Icon */}
                  <div className="relative flex-shrink-0 w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center text-2xl shadow-sm z-10">
                    {m.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-gray-50 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-brand-600 text-white text-xs font-black px-3 py-1 rounded-full">{m.year}</span>
                      <h3 className="font-black text-gray-900 text-lg">{m.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why different ── */}
      <section className="py-16 bg-brand-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">ما الذي يجعل حمزة مختلفاً؟</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              'يفهم مشاكل العرب في تعلم الإنجليزية لأنه مر بنفس التجربة',
              'يركز على الكلام الحقيقي لا على القواعد المعقدة',
              'يبني الثقة بالنفس قبل أي شيء آخر',
              'نتائج مثبتة مع أكثر من 2000 طالب من دول مختلفة',
              'أسلوب ممتع ومحفّز يجعلك تتمنى كل درس',
              'متاح للدعم والأسئلة خارج أوقات الدروس',
            ].map((point) => (
              <div key={point} className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-5">
                <CheckCircle size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-blue-100/90">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Heart size={30} className="text-brand-600" fill="currentColor" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            جاهز تبدأ رحلتك مع حمزة؟
          </h2>
          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            انضم إلى آلاف الطلاب الذين غيّروا مستواهم وفتحوا أبواباً جديدة في حياتهم.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-brand-600/30 transition-all duration-300 flex items-center gap-2"
            >
              عرض الدورات
              <ArrowLeft size={18} />
            </Link>
            <a
              href="https://wa.me/212764189311?text=مرحباً%20حمزة،%20أريد%20التواصل%20معك"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-gray-200 text-gray-700 hover:border-brand-500 hover:text-brand-700 font-bold py-4 px-8 rounded-2xl transition-all duration-300"
            >
              تواصل معه مباشرة
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
