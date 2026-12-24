import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { site } from '../data/portfolioData.js'
import { gsap } from '../lib/gsap.js'
import { prefersReducedMotion } from '../lib/motion.js'
import HeroField from './HeroField.jsx'
import HeroVisual from './HeroVisual.jsx'
import Magnetic from './Magnetic.jsx'
import Shell from './Shell.jsx'

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        yPercent: 110,
        duration: 1.15,
        stagger: 0.08,
        ease: 'power4.out',
      })
      gsap.from('.hero-fade', {
        y: 16,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.4,
        ease: 'power3.out',
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="top" ref={root} className="relative min-h-svh overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="orb -right-40 -top-48" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] opacity-70 lg:block" aria-hidden="true">
        <HeroField />
      </div>

      <Shell className="relative flex min-h-svh flex-col justify-center pb-16 pt-20 md:pt-24">
        <div className="grid items-end gap-12 xl:grid-cols-[1.05fr_0.95fr] xl:gap-8">
          <div>
            <h1 className="text-[clamp(3rem,5vw,5.35rem)] leading-[0.96] text-paper">
              {site.heroHeading.map((line) => (
                <span key={line.text} className="-my-[0.08em] block overflow-hidden py-[0.08em]">
                  <span
                    className={`hero-line block ${
                      line.serif
                        ? 'font-serif font-normal italic tracking-[-0.03em]'
                        : 'font-medium tracking-[-0.045em]'
                    }`}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-fade mt-8 max-w-xl text-base leading-relaxed text-mute md:text-lg">
              {site.heroText}
            </p>

            <div className="hero-fade mt-6">
              <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {site.availability}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {site.roles.map((role) => (
                  <li key={role} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                    <span className="h-1 w-1 rounded-full bg-paper/50" aria-hidden="true" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={site.primaryHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white"
                >
                  {site.primaryCta}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a
                  href={site.secondaryHref}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm text-paper transition-colors hover:border-white/40"
                >
                  {site.secondaryCta}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a
                  href={`${import.meta.env.BASE_URL}${site.resumeHref.replace(/^\//, '')}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm text-paper transition-colors hover:border-accent/60 hover:text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mustafa-Burhanuddin-Resume.pdf"
                  aria-label="Download Mustafa Burhanuddin's resume"
                >
                  {site.resumeCta}
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </div>

            <a
              href="#about"
              className="hero-fade mt-14 inline-flex items-center gap-4 text-mute transition-colors hover:text-paper"
            >
              <span className="relative block h-12 w-px overflow-hidden bg-white/15" aria-hidden="true">
                <span className="scroll-cue absolute left-0 top-0 h-3 w-px bg-paper" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Scroll</span>
            </a>
          </div>

          <div className="hero-fade">
            <HeroVisual />
          </div>
        </div>
      </Shell>
    </section>
  )
}
