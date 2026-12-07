import { Award, Medal, Trophy } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'

const achievements = [
  {
    category: 'Academic Achievement',
    title: 'Class 10th',
    detail: '79%',
    Icon: Award,
    accent: 'text-accent',
  },
  {
    category: 'Sports Achievement',
    title: 'Interschool Taekwondo Champion',
    detail: 'Taekwondo',
    Icon: Medal,
    accent: 'text-violet',
  },
  {
    category: 'Competition Achievement',
    title: 'Spell B Interschool Quiz',
    detail: 'Runner-up · 2022',
    Icon: Trophy,
    accent: 'text-accent',
  },
]

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="scroll-mt-28 py-24 md:py-32 lg:py-40"
    >
      <Shell>
        <SectionHeading
          id="achievements-title"
          index="06"
          kicker="Achievements"
          title="Beyond the Code – Achievements & Accomplishments"
        >
          Interests, discipline, and curiosity outside software development.
        </SectionHeading>

        <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3 md:mt-20">
          {achievements.map(({ category, title, detail, Icon, accent }, index) => (
            <article
              key={category}
              className="group relative min-h-72 overflow-hidden bg-ink p-7 transition-colors duration-500 hover:bg-ink-raised md:min-h-80 md:p-8"
              data-reveal
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={`grid h-11 w-11 place-items-center rounded-full border border-white/15 ${accent}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
              <div className="absolute bottom-7 left-7 right-7 md:bottom-8 md:left-8 md:right-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{category}</p>
                <h3 className="mt-4 max-w-sm text-2xl leading-tight tracking-[-0.03em] text-paper md:text-3xl">
                  {title}
                </h3>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm text-mute">{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </Shell>
    </section>
  )
}
