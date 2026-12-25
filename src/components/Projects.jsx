import { ArrowUpRight } from 'lucide-react'
import { miniProjects, projects, projectsSection } from '../data/projectsData.js'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'

function ProjectArt({ visual }) {
  if (visual === 'lanes') {
    return (
      <svg viewBox="0 0 800 520" className="project-art absolute inset-0 h-full w-full" aria-hidden="true">
        {[70, 150, 230, 310, 390, 470].map((y) => (
          <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="rgba(244,241,234,0.12)" />
        ))}
        <g className="drift">
          <line x1="0" y1="230" x2="160" y2="230" stroke="#9ad7ff" strokeWidth="1.5" />
        </g>
      </svg>
    )
  }

  if (visual === 'nodes') {
    const dots = [
      [90, 360],
      [230, 150],
      [420, 230],
      [300, 400],
      [560, 120],
      [650, 340],
    ]
    return (
      <svg viewBox="0 0 800 520" className="project-art absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M90 360 L230 150 L420 230 L560 120" fill="none" stroke="rgba(244,241,234,0.22)" />
        <path d="M230 150 L300 400 L650 340" fill="none" stroke="rgba(196,181,253,0.55)" />
        <path d="M420 230 L650 340" fill="none" stroke="rgba(154,215,255,0.45)" />
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#f4f1ea" />
        ))}
      </svg>
    )
  }

  if (visual === 'type') {
    return (
      <div className="project-art absolute inset-0" aria-hidden="true">
        <p className="absolute -bottom-10 left-2 font-serif text-[9rem] italic leading-none text-white/[0.08] md:text-[14rem]">
          API
        </p>
        <span className="absolute right-10 top-10 h-28 w-28 rounded-full border border-accent/50" />
        <span className="absolute right-16 top-16 h-16 w-16 rounded-full border border-white/15" />
      </div>
    )
  }

  return (
    <svg viewBox="0 0 800 800" className="project-art absolute -right-16 -top-24 h-[130%] w-auto" aria-hidden="true">
      <g className="spin">
        <circle cx="400" cy="400" r="300" fill="none" stroke="rgba(154,215,255,0.55)" strokeWidth="1" strokeDasharray="2 10" />
      </g>
      {[140, 210, 280, 360].map((radius) => (
        <circle key={radius} cx="400" cy="400" r={radius} fill="none" stroke="rgba(244,241,234,0.16)" strokeWidth="1" />
      ))}
    </svg>
  )
}

function ProjectLink({ href, children }) {
  if (!href) {
    return null
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="pointer-events-auto relative inline-flex items-center gap-1 text-paper transition-colors hover:text-accent"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-28 py-24 md:py-32 lg:py-40">
      <Shell>
        <SectionHeading
          id="projects-title"
          index={projectsSection.index}
          kicker={projectsSection.kicker}
          title={projectsSection.title}
        >
          {projectsSection.intro}
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 gap-4 md:mt-20 lg:grid-cols-12">
          {projects.map((project) => (
            <article
              key={project.id}
              data-reveal
              onMouseEnter={(event) => {
                const video = event.currentTarget.querySelector('video')
                if (!video) return
                const playback = video.play()
                playback?.catch((error) => console.error('Unable to play project preview video.', error))
              }}
              onMouseLeave={(event) => {
                const video = event.currentTarget.querySelector('video')
                if (!video) return
                video.pause()
                video.currentTime = 0
              }}
              className={`group relative flex min-h-[440px] flex-col justify-end overflow-hidden border border-white/10 bg-ink p-6 transition-colors duration-500 hover:border-white/25 sm:p-8 lg:min-h-[520px] ${
                project.size === 'large' ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <div className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                {project.image ? (
                  <img src={project.image} alt="" className="h-full w-full object-cover" />
                ) : (
                  <ProjectArt visual={project.visual} />
                )}
                {project.video ? (
                  <video
                    src={project.video}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : null}
              </div>
              <div className="project-card-shade pointer-events-none absolute inset-0" />
              <a
                href={project.live || project.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${project.title}`}
                className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-4px]"
              />

              <div className="project-card-content pointer-events-none relative z-20">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {project.number}
                  <span className="mx-2 text-faint">/</span>
                  Project
                </p>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <h3 className="text-3xl tracking-[-0.03em] text-paper transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
                    {project.title}
                  </h3>
                  {project.live || project.github ? (
                    <a
                      href={project.live || project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.live ? 'Open Live Project' : 'View Project Code'}: ${project.title}`}
                      title={project.live ? 'Open Live Project' : 'View Project Code'}
                      className="pointer-events-auto relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-paper transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                    >
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute md:text-base">{project.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
                  {project.stack.map((tech) => (
                    <li key={tech} className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/80">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="pointer-events-auto mt-6 flex gap-5 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <ProjectLink href={project.github}>GitHub</ProjectLink>
                  <ProjectLink href={project.live}>Live</ProjectLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-white/10 pt-12 md:mt-24" data-reveal>
          <div className="flex items-end justify-between gap-6">
            <h3 className="text-2xl tracking-[-0.03em] text-paper md:text-3xl">Mini Projects</h3>
            <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:block">03 / Studies</p>
          </div>
          <div className="mt-8 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {miniProjects.map((project, index) => (
              <a
                key={project.title}
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative isolate min-h-44 overflow-hidden bg-ink p-6 transition-colors duration-500 hover:bg-ink-raised md:p-8"
              >
                <img
                  src={project.image}
                  alt=""
                  className="project-mini-image absolute inset-0 z-0 h-full w-full object-cover opacity-65 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="project-mini-shade pointer-events-none absolute inset-0 z-0" />
                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-mono text-[10px] text-paper/75">{String(index + 1).padStart(2, '0')}</span>
                  <ArrowUpRight className="h-4 w-4 text-paper transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                </div>
                <p className="relative z-10 mt-16 max-w-xs text-lg leading-snug tracking-tight text-paper">{project.title}</p>
                <p className="relative z-10 mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">Live demo</p>
              </a>
            ))}
          </div>
        </div>
      </Shell>
    </section>
  )
}
