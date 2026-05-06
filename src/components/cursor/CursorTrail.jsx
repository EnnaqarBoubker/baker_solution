import { useRef, useEffect } from 'react'
import { useCursor } from '../../context/CursorContext'

const MAX_PARTICLES  = 60
const TRAIL_LENGTH   = 28
const TRAIL_FADE     = 0.93
const MIN_SPEED      = 1.5

// Color palette: blues, cyans, purples, occasional pink/teal — all feel "blue-ish"
const COLORS = [
  [0,   229, 255],   // cyan (brand)
  [50,  180, 255],   // sky blue
  [100, 140, 255],   // soft blue
  [140, 100, 255],   // violet
  [180, 80,  255],   // purple
  [0,   200, 220],   // teal
  [80,  200, 255],   // light blue
  [200, 100, 255],   // magenta-ish purple
  [0,   255, 200],   // mint / green-cyan
  [255, 100, 200],   // pink pop (rare accent)
]

function randomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)]
}

export default function CursorTrail() {
  const { pos, speed, visible, isMobile } = useCursor()
  const canvasRef   = useRef(null)
  const particles   = useRef([])
  const trail       = useRef([])
  const rafRef      = useRef(null)

  useEffect(() => {
    if (isMobile.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const spd = speed.current
      const vis = visible.current

      // ── Spawn trail dots ──
      if (vis && spd > MIN_SPEED) {
        const [r, g, b] = randomColor()
        trail.current.push({
          x: pos.current.x,
          y: pos.current.y,
          opacity: Math.min(0.3 + spd * 0.012, 0.8),
          size: Math.min(2.5 + spd * 0.04, 7),
          r, g, b,
        })
      }
      if (trail.current.length > TRAIL_LENGTH) {
        trail.current = trail.current.slice(-TRAIL_LENGTH)
      }

      // ── Spawn burst particles on faster movement ──
      if (vis && spd > 4) {
        const count = Math.min(Math.floor(spd * 0.2), 4)
        for (let n = 0; n < count; n++) {
          const angle = Math.random() * Math.PI * 2
          const force = 0.5 + Math.random() * (spd * 0.15)
          const [r, g, b] = randomColor()
          particles.current.push({
            x: pos.current.x + (Math.random() - 0.5) * 6,
            y: pos.current.y + (Math.random() - 0.5) * 6,
            vx: Math.cos(angle) * force,
            vy: Math.sin(angle) * force,
            size: 1.5 + Math.random() * 3,
            opacity: 0.5 + Math.random() * 0.4,
            r, g, b,
            life: 1,
            decay: 0.015 + Math.random() * 0.02,
          })
        }
      }
      if (particles.current.length > MAX_PARTICLES) {
        particles.current = particles.current.slice(-MAX_PARTICLES)
      }

      // ── Draw trail dots ──
      for (let i = trail.current.length - 1; i >= 0; i--) {
        const d = trail.current[i]
        d.opacity *= TRAIL_FADE
        d.size    *= 0.97
        if (d.opacity < 0.01) { trail.current.splice(i, 1); continue }

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${d.r}, ${d.g}, ${d.b}, ${d.opacity})`
        ctx.fill()

        // Glow ring
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${d.r}, ${d.g}, ${d.b}, ${d.opacity * 0.15})`
        ctx.fill()
      }

      // ── Connect trail with gradient line ──
      if (trail.current.length > 2) {
        for (let i = 1; i < trail.current.length; i++) {
          const a = trail.current[i - 1]
          const b = trail.current[i]
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(${b.r}, ${b.g}, ${b.b}, ${Math.min(a.opacity, b.opacity) * 0.6})`
          ctx.lineWidth = Math.max(a.size * 1.2, 2)
          ctx.lineCap = 'round'
          ctx.lineJoin = 'round'
          ctx.stroke()
        }
      }

      // ── Draw & update burst particles ──
      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i]
        p.x  += p.vx
        p.y  += p.vy
        p.vx *= 0.96
        p.vy *= 0.96
        p.life -= p.decay
        p.size *= 0.985

        if (p.life <= 0) { particles.current.splice(i, 1); continue }

        const alpha = p.opacity * p.life
        // Particle core
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha})`
        ctx.fill()

        // Outer glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha * 0.1})`
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [pos, speed, visible, isMobile])

  if (isMobile.current) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9997]"
      style={{ willChange: 'contents' }}
    />
  )
}
