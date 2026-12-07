import { useEffect, useRef, useState } from 'react'
import { prefersFinePointer, prefersReducedMotion } from '../lib/motion.js'

// Orbit configuration: edit this one block to change chip names, copy, radii, speeds, and targets.
const ORBIT_CONFIG = {
  viewSize: 400,
  radii: { inner: 108, outer: 156 },
  speeds: { inner: 0.000095, outer: 0.000065 },
  chips: [
    { label: 'HTML', ring: 'inner', angle: 270, text: 'Semantic, accessible markup.', target: '#projects' },
    { label: 'CSS', ring: 'inner', angle: 342, text: 'Responsive layouts, animations, design systems.', target: '#projects' },
    { label: 'JavaScript', ring: 'inner', angle: 54, text: 'Interactive UI without heavy frameworks.', target: '#projects' },
    { label: 'React', ring: 'inner', angle: 126, text: 'Component-based apps, used in my Order Tracker project.', target: '#projects' },
    { label: 'GSAP', ring: 'inner', angle: 198, text: 'Scroll and entrance animations, used in my portfolio builds.', target: '#projects' },
    { label: 'Figma', ring: 'outer', angle: 18, text: 'UI design and prototyping before code.', target: null },
    { label: 'REST APIs', ring: 'outer', angle: 138, text: 'Connecting frontends to live data.', target: '#projects' },
    { label: 'MuleSoft', ring: 'outer', angle: 258, text: 'Enterprise integration experience behind the UI.', target: null },
  ],
}

export default function HeroVisual() {
  const root = useRef(null)
  const stage = useRef(null)
  const grid = useRef(null)
  const chipRefs = useRef([])
  const [activeChip, setActiveChip] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ left: '50%', top: '50%' })
  const [visible, setVisible] = useState(true)
  const [paused, setPaused] = useState(false)
  const reduce = typeof window !== 'undefined' && prefersReducedMotion()

  useEffect(() => {
    const node = root.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '80px',
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!reduce) return undefined
    const size = stage.current?.clientWidth || ORBIT_CONFIG.viewSize
    const scale = size / ORBIT_CONFIG.viewSize

    ORBIT_CONFIG.chips.forEach((chip, index) => {
      const node = chipRefs.current[index]
      if (!node) return
      const radius = ORBIT_CONFIG.radii[chip.ring] * scale
      const angle = chip.angle * Math.PI / 180
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      node.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
    })
  }, [reduce])

  useEffect(() => {
    if (reduce || !visible || paused) return undefined

    let frame = 0
    let start = performance.now()
    const elapsedOffset = 0

    const animate = (now) => {
      if (document.hidden) {
        frame = requestAnimationFrame(animate)
        return
      }
      const elapsed = now - start + elapsedOffset
      const size = stage.current?.clientWidth || ORBIT_CONFIG.viewSize
      const scale = size / ORBIT_CONFIG.viewSize

      ORBIT_CONFIG.chips.forEach((chip, index) => {
        const node = chipRefs.current[index]
        if (!node) return
        const ring = chip.ring
        const radius = ORBIT_CONFIG.radii[ring] * scale
        const direction = ring === 'outer' ? -1 : 1
        // Convert polar angle to x/y position; cosine/sine keep chips on fixed concentric radii.
        const angle = (chip.angle + elapsed * ORBIT_CONFIG.speeds[ring] * direction * 180 / Math.PI) * Math.PI / 180
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        node.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
      })
      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [reduce, visible, paused])

  const showChip = (chip, index) => {
    setActiveChip(chip.label)
    setPaused(true)

    const node = chipRefs.current[index]
    const stageNode = stage.current
    if (!node || !stageNode) return
    const nodeRect = node.getBoundingClientRect()
    const stageRect = stageNode.getBoundingClientRect()
    const cardWidth = Math.min(220, stageRect.width - 16)
    const desiredLeft = nodeRect.left - stageRect.left + nodeRect.width / 2
    const desiredTop = nodeRect.top - stageRect.top + nodeRect.height / 2
    const left = Math.max(cardWidth / 2 + 8, Math.min(stageRect.width - cardWidth / 2 - 8, desiredLeft))
    const top = Math.max(58, Math.min(stageRect.height - 58, desiredTop - 48))
    setTooltipPosition({ left: `${left}px`, top: `${top}px` })
  }

  const clearChip = () => {
    setActiveChip(null)
    setPaused(false)
  }

  const handleClick = (chip) => {
    if (!chip.target) return
    const target = document.querySelector(chip.target)
    target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  const onMove = (event) => {
    if (!prefersFinePointer() || reduce) return
    const node = stage.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    node.style.setProperty('--orbit-x', `${(x * 8).toFixed(2)}px`)
    node.style.setProperty('--orbit-y', `${(y * 8).toFixed(2)}px`)
    if (grid.current) {
      grid.current.style.setProperty('--grid-x', `${(x * 18).toFixed(2)}px`)
      grid.current.style.setProperty('--grid-y', `${(y * 18).toFixed(2)}px`)
    }
  }

  const onLeave = () => {
    if (stage.current) {
      stage.current.style.setProperty('--orbit-x', '0px')
      stage.current.style.setProperty('--orbit-y', '0px')
    }
    if (grid.current) {
      grid.current.style.setProperty('--grid-x', '0px')
      grid.current.style.setProperty('--grid-y', '0px')
    }
  }

  return (
    <div ref={root} className="orbit-root relative mx-auto w-full max-w-[540px]" aria-label="Frontend and integration skill orbit">
      <div
        ref={grid}
        className="orbit-grid-fade pointer-events-none absolute inset-[-12%] opacity-40"
        aria-hidden="true"
      />
      <div
        ref={stage}
        className={`orbit-stage relative aspect-square w-full ${paused ? 'is-paused' : ''}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <svg className="orbit-rings absolute inset-0 h-full w-full" viewBox="0 0 400 400" aria-hidden="true">
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(154,215,255,0.18)" />
              <stop offset="70%" stopColor="rgba(154,215,255,0)" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="170" fill="url(#coreGlow)" />
          <circle className="orbit-ring orbit-ring-inner" cx="200" cy="200" r="108" fill="none" stroke="rgba(244,241,234,0.18)" strokeWidth="1" strokeDasharray="1.5 8" />
          <circle className="orbit-ring orbit-ring-outer" cx="200" cy="200" r="156" fill="none" stroke="rgba(244,241,234,0.22)" strokeWidth="1" strokeDasharray="1.5 8" />
        </svg>

        <div className="orbit-core absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/80 text-center backdrop-blur-md">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">Focus</p>
            <p className="font-serif text-[1.65rem] italic leading-none text-paper">Frontend</p>
          </div>
        </div>

        {ORBIT_CONFIG.chips.map((chip, index) => (
          <button
            ref={(node) => { chipRefs.current[index] = node }}
            key={chip.label}
            type="button"
            data-target={chip.target || undefined}
            className={`orbit-chip absolute left-1/2 top-1/2 ${activeChip === chip.label ? 'is-active' : ''}`}
            aria-label={chip.label}
            aria-describedby={activeChip === chip.label ? 'orbit-tooltip' : undefined}
            onMouseEnter={() => showChip(chip, index)}
            onMouseLeave={clearChip}
            onFocus={() => showChip(chip, index)}
            onBlur={clearChip}
            onClick={() => {
              showChip(chip, index)
              handleClick(chip)
            }}
          >
            <span className="orbit-chip-dot" aria-hidden="true" />
            <span>{chip.label}</span>
          </button>
        ))}

        {activeChip ? (
          <div
            id="orbit-tooltip"
            role="tooltip"
            className="orbit-tooltip"
            style={{ left: tooltipPosition.left, top: tooltipPosition.top }}
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">{activeChip}</span>
            <span className="mt-1 block text-xs leading-snug text-paper">
              {ORBIT_CONFIG.chips.find((chip) => chip.label === activeChip)?.text}
            </span>
          </div>
        ) : null}

        <div className="selection-box selection-box-core" aria-hidden="true">
          <i /><i /><i /><i />
          <span>Hero / 1280px</span>
        </div>

        <div className="orbit-palette" aria-hidden="true">
          {[ 'var(--color-accent)', 'var(--color-paper)', 'var(--color-mute)', 'var(--color-ink-raised)' ].map((color, index) => (
            <span key={index} style={{ background: color }} />
          ))}
        </div>
        <p className="orbit-type" aria-hidden="true">Aa</p>
        <div className="orbit-cursor" aria-hidden="true"><span>Mustafa</span></div>
      </div>

      <div className="orbit-mobile" aria-label="Frontend and integration skills">
        {ORBIT_CONFIG.chips.map((chip) => (
          <div key={chip.label}>
            <button
              type="button"
              data-target={chip.target || undefined}
              className={activeChip === chip.label ? 'is-active' : ''}
              aria-label={chip.label}
              aria-describedby={activeChip === chip.label ? 'mobile-orbit-tooltip' : undefined}
              onMouseEnter={() => setActiveChip(chip.label)}
              onMouseLeave={() => setActiveChip(null)}
              onFocus={() => setActiveChip(chip.label)}
              onBlur={() => setActiveChip(null)}
              onClick={() => {
                setActiveChip(chip.label)
                handleClick(chip)
              }}
            >
              <span className="orbit-chip-dot" aria-hidden="true" />
              {chip.label}
            </button>
            {activeChip === chip.label ? (
              <p id="mobile-orbit-tooltip" role="tooltip" className="orbit-mobile-tooltip">{chip.text}</p>
            ) : null}
          </div>
        ))}
      </div>

      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
        Frontend craft · enterprise integration
      </p>
    </div>
  )
}
