import { useEffect, useRef } from 'react'

export default function HeroField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    if (!context) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let width = 0
    let height = 0
    let frame = 0
    let running = true

    const points = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00022,
      vy: (Math.random() - 0.5) * 0.00022,
    }))

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      if (!running) return
      context.clearRect(0, 0, width, height)
      if (!reduce) {
        points.forEach((point) => {
          point.x += point.vx
          point.y += point.vy
          if (point.x <= 0 || point.x >= 1) point.vx *= -1
          if (point.y <= 0 || point.y >= 1) point.vy *= -1
        })
      }
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const dx = (points[i].x - points[j].x) * width
          const dy = (points[i].y - points[j].y) * height
          const dist = Math.hypot(dx, dy)
          if (dist < 128) {
            context.strokeStyle = `rgba(154, 215, 255, ${(1 - dist / 128) * 0.3})`
            context.beginPath()
            context.moveTo(points[i].x * width, points[i].y * height)
            context.lineTo(points[j].x * width, points[j].y * height)
            context.stroke()
          }
        }
      }
      context.fillStyle = 'rgba(244, 241, 234, 0.82)'
      points.forEach((point) => {
        context.beginPath()
        context.arc(point.x * width, point.y * height, 1.2, 0, Math.PI * 2)
        context.fill()
      })
      if (!reduce) frame = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      running = !document.hidden
      if (running) draw()
      else cancelAnimationFrame(frame)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', onVisibility)
    draw()

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="h-full w-full" aria-hidden="true" />
}
