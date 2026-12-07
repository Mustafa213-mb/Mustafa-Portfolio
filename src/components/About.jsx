import { useLayoutEffect, useRef } from 'react'
import { about, stats } from '../data/portfolioData.js'
import { gsap } from '../lib/gsap.js'
import { prefersReducedMotion } from '../lib/motion.js'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'
import mustafaPortrait from '../assets/mustafa-portrait.jpeg'

function Stat({ item }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return undefined
    const number = node.querySelector('[data-count]')
    const counter = { value: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        value: item.value,
        duration: 1.25,
        ease: 'power2.out',
        scrollTrigger: { trigger: node, start: 'top 88%' },
        onUpdate: () => {
          number.textContent = String(Math.round(counter.value)).padStart(2, '0')
        },
      })
    })
    return () => ctx.revert()
  }, [item.value])

  return (
    <div ref={ref} className="border-t border-white/10 pt-6" data-reveal>
      <p data-count className="font-serif text-5xl italic tracking-tight text-paper md:text-6xl">
        {String(item.value).padStart(2, '0')}
      </p>
      <p className="mt-4 text-sm text-paper">{item.label}</p>
      <p className="mt-1 text-sm leading-relaxed text-mute">{item.detail}</p>
    </div>
  )
}

function AboutIllustration() {
  return (
    <div className="group relative aspect-[4/5] overflow-hidden bg-ink">
      <img
        src={mustafaPortrait}
        alt="Mustafa Burhanuddin"
        className="absolute inset-0 h-full w-full object-cover object-[center_20%] transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,8,11,0.48)_0%,rgba(7,8,11,0.12)_48%,transparent_78%)]" />
      <span className="absolute left-7 top-7 font-mono text-[10px] uppercase tracking-[0.18em] text-paper">
        Portrait / 01
      </span>
      <div className="portrait-profile absolute inset-x-5 bottom-5 p-3 text-paper md:inset-x-6 md:bottom-6 md:p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">Profile</p>
            <p className="mt-1 font-serif text-2xl italic leading-none md:text-3xl">Mustafa</p>
          </div>
          <span className="pb-1 text-right font-mono text-[8px] uppercase tracking-[0.12em] text-white/75">
            Frontend · Integration
          </span>
        </div>
        <dl className="mt-2">
          {about.profile.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[4.5rem_1fr] gap-2 py-1">
              <dt className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/65">{label}</dt>
              <dd className="text-[11px] leading-snug text-white/90">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28 py-24 md:py-32 lg:py-40">
      <Shell>
        <div className="grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="about-title" index={about.index} kicker={about.kicker} title={about.title} />
            <div className="mt-10 space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-2xl text-base leading-relaxed text-mute md:text-lg" data-reveal>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-3" data-reveal>
              {[
                ['Professional interests', about.professionalInterests],
                ['Personal interests', about.personalInterests],
                ['Communication', about.communication],
              ].map(([heading, items]) => (
                <div key={heading} className="border-t border-white/10 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{heading}</p>
                  <ul className="mt-3 space-y-1.5">
                    {items.map((item) =>
                      heading === 'Personal interests' && item.startsWith('Exploring and learning new languages') ? (
                        <li key={item}>
                          <span className="text-sm leading-relaxed text-mute">{item}</span>
                          <span
                            className="mt-2 flex gap-2 text-sm text-accent"
                            aria-label="Arabic, Japanese, Urdu, English"
                          >
                            <span lang="ar" dir="rtl">العربية</span>
                            <span lang="ja">日本語</span>
                            <span lang="ur" dir="rtl">اردو</span>
                            <span lang="en">English</span>
                          </span>
                        </li>
                      ) : (
                        <li key={item} className="text-sm leading-relaxed text-mute">{item}</li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5" data-reveal>
            <AboutIllustration />
          </aside>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3 md:mt-24">
          {stats.map((item) => (
            <Stat key={item.label} item={item} />
          ))}
        </div>

        <blockquote className="mt-16 max-w-4xl border-t border-white/10 pt-10 md:mt-24" data-reveal>
          <p className="font-serif text-3xl italic leading-snug tracking-[-0.03em] text-paper md:text-4xl">
            “{about.philosophy}”
          </p>
        </blockquote>
      </Shell>
    </section>
  )
}
