import { useRef } from 'react'
import { prefersFinePointer, prefersReducedMotion } from '../lib/motion.js'

export default function Magnetic({ children, className = '', strength = 0.32 }) {
  const ref = useRef(null)

  const onMove = (event) => {
    if (!prefersFinePointer() || prefersReducedMotion()) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)'
  }

  return (
    <span
      ref={ref}
      className={`inline-flex transition-transform duration-300 ease-out ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </span>
  )
}
