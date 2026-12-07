import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { prefersFinePointer, prefersReducedMotion } from '../lib/motion.js'

export default function CustomCursor() {
  const ring = useRef(null)

  useEffect(() => {
    if (!prefersFinePointer() || prefersReducedMotion()) return undefined
    const el = ring.current
    if (!el) return undefined

    gsap.set(el, { xPercent: -50, yPercent: -50 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

    const onMove = (event) => {
      el.classList.add('is-on')
      xTo(event.clientX)
      yTo(event.clientY)
    }

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest('a, button') : null
      el.classList.toggle('is-active', Boolean(target))
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerover', onOver)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [])

  return <div ref={ring} className="cursor-ring" aria-hidden="true" />
}
