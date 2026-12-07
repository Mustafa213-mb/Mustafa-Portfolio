import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { contact, site } from '../data/portfolioData.js'
import Magnetic from './Magnetic.jsx'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'

const links = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: 'LinkedIn', value: 'Mustafa Burhanuddin', href: site.linkedin, Icon: Linkedin },
  { label: 'GitHub', value: 'Mustafa213-mb', href: site.github, Icon: Github },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-28 overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="grid-fade pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="orb -left-48 bottom-0 opacity-80" aria-hidden="true" />
      <Shell className="relative">
        <SectionHeading id="contact-title" index={contact.index} kicker={contact.kicker} title={contact.title}>
          {contact.text}
        </SectionHeading>

        <div className="mt-10" data-reveal>
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white"
            >
              {contact.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
        </div>

        <div className="mt-14 border-b border-white/10" data-reveal>
          {links.map((link) => {
            const external = link.href.startsWith('http')
            return (
              <a
                key={link.label}
                href={link.href}
                {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="group flex items-center justify-between gap-6 border-t border-white/10 py-6 md:py-8"
              >
                <span className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-accent">
                    <link.Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-mute">{link.label}</span>
                    <span className="mt-2 block text-xl tracking-tight text-paper transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                      {link.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-paper transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            )
          })}
        </div>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-faint" data-reveal>
          {contact.note}
        </p>
      </Shell>
    </section>
  )
}
