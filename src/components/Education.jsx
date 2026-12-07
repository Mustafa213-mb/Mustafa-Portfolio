import { education, educationSection } from '../data/portfolioData.js'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'
import Timeline from './Timeline.jsx'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="scroll-mt-28 py-24 md:py-32 lg:py-40">
      <Shell>
        <SectionHeading
          id="education-title"
          index={educationSection.index}
          kicker={educationSection.kicker}
          title={educationSection.title}
        >
          {educationSection.intro}
        </SectionHeading>

        <Timeline
          items={education}
          render={(item) => (
            <article className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{item.period.padStart(2, '0')}</p>
              <h3 className="mt-3 text-2xl tracking-[-0.03em] text-paper md:text-4xl">{item.title}</h3>
              <p className="mt-3 text-base text-mute md:text-lg">{item.detail}</p>
            </article>
          )}
        />
      </Shell>
    </section>
  )
}
