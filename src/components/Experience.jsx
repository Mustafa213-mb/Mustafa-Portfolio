import { experience, experienceSection } from '../data/portfolioData.js'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-28 py-24 md:py-32 lg:py-40">
      <Shell>
        <SectionHeading
          id="experience-title"
          index={experienceSection.index}
          kicker={experienceSection.kicker}
          title={experienceSection.title}
        >
          {experienceSection.intro}
        </SectionHeading>

        <div className="mt-16 md:mt-20">
          {experience.map((job) => (
            <article
              key={job.id}
              className="relative overflow-hidden border-l-2 border-violet bg-ink-raised/55 p-7 shadow-[0_24px_80px_var(--page-shadow)] md:p-10 lg:p-12"
              data-reveal
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-violet/10 blur-3xl" aria-hidden="true" />
              <div className="relative grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet">{job.period}</p>
                  <h3 className="mt-5 text-3xl leading-tight tracking-[-0.04em] text-paper md:text-5xl">
                    {job.role}
                  </h3>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-mute">{job.company}</p>
                  <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-paper/85">
                    {job.summary}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Key contribution</h4>
                  <ul className="mt-5 space-y-4">
                    {job.focus.map((line) => (
                      <li key={line} className="grid grid-cols-[14px_1fr] gap-3 text-sm leading-relaxed text-paper/85 md:text-base">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {job.exposure.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-violet/25 bg-violet/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Shell>
    </section>
  )
}
