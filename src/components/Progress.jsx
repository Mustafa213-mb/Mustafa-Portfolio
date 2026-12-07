import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { prefersReducedMotion } from '../lib/motion.js'

export default function Progress() {
  const bar = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.set(bar.current, { scaleX: 0, transformOrigin: 'left center' })
      gsap.to(bar.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.25 },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={bar}
      className="pointer-events-none fixed left-0 top-0 z-[70] h-px w-full origin-left bg-accent"
      aria-hidden="true"
    />
  )
}
