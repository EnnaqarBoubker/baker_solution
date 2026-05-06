import { useRef, useEffect } from 'react'
import { useCursor } from '../../context/CursorContext'

const LERP_DOT   = 0.35
const LERP_RING  = 0.12
const LERP_HOVER = 0.15

function lerp(a, b, t) { return a + (b - a) * t }

export default function CustomCursor() {
  const { pos, smoothPos, speed, hoverData, visible, isMobile, isIdle } = useCursor()

  const dotRef     = useRef(null)
  const ringRef    = useRef(null)
  const glowRef    = useRef(null)
  const textRef    = useRef(null)
  const rafRef     = useRef(null)
  const innerPos   = useRef({ x: -100, y: -100 })
  const ringScale  = useRef(1)
  const currentScale = useRef(1)
  const currentOpacity = useRef(0)

  useEffect(() => {
    if (isMobile.current) return

    const animate = () => {
      const dotEl  = dotRef.current
      const ringEl = ringRef.current
      const glowEl = glowRef.current
      const textEl = textRef.current
      if (!dotEl || !ringEl) { rafRef.current = requestAnimationFrame(animate); return }

      // Lerp inner dot
      innerPos.current.x = lerp(innerPos.current.x, pos.current.x, LERP_DOT)
      innerPos.current.y = lerp(innerPos.current.y, pos.current.y, LERP_DOT)

      // Lerp outer ring (smoother)
      smoothPos.current.x = lerp(smoothPos.current.x, pos.current.x, LERP_RING)
      smoothPos.current.y = lerp(smoothPos.current.y, pos.current.y, LERP_RING)

      // Speed-based stretch
      const spd = speed.current
      const stretch = Math.min(spd * 0.008, 0.4)
      const angle   = Math.atan2(pos.current.y - smoothPos.current.y, pos.current.x - smoothPos.current.x)

      // Hover scale
      const hover   = hoverData.current
      const targetScale = hover.active ? hover.scale : 1
      ringScale.current = lerp(ringScale.current, targetScale, LERP_HOVER)

      // Visibility + idle
      const targetOpacity = visible.current ? 1 : 0
      currentOpacity.current = lerp(currentOpacity.current, targetOpacity, 0.15)

      const idleScale = isIdle.current ? 1.2 + Math.sin(Date.now() * 0.003) * 0.15 : 1
      const finalScale = ringScale.current * idleScale

      // Inner dot
      dotEl.style.transform = `translate(${innerPos.current.x}px, ${innerPos.current.y}px) translate(-50%, -50%)`
      dotEl.style.opacity = currentOpacity.current

      // Outer ring with stretch
      const scaleX = finalScale + stretch
      const scaleY = Math.max(finalScale - stretch * 0.5, finalScale * 0.7)
      ringEl.style.transform = `translate(${smoothPos.current.x}px, ${smoothPos.current.y}px) translate(-50%, -50%) rotate(${angle}rad) scale(${scaleX}, ${scaleY})`
      ringEl.style.opacity = currentOpacity.current

      // Glow intensity
      const glowStrength = hover.active ? 0.6 : 0.15 + spd * 0.005
      if (glowEl) {
        glowEl.style.transform = `translate(${smoothPos.current.x}px, ${smoothPos.current.y}px) translate(-50%, -50%) scale(${finalScale})`
        glowEl.style.opacity = Math.min(glowStrength, 0.7) * currentOpacity.current
      }

      // Hover text
      if (textEl) {
        textEl.style.transform = `translate(${smoothPos.current.x}px, ${smoothPos.current.y}px) translate(-50%, -50%)`
        textEl.style.opacity = hover.active && hover.text ? 1 : 0
        textEl.textContent = hover.text || ''
      }

      // Border color on hover
      ringEl.style.borderColor = hover.active
        ? 'rgba(0, 229, 255, 0.9)'
        : 'rgba(0, 229, 255, 0.5)'

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [pos, smoothPos, speed, hoverData, visible, isMobile, isIdle])

  if (isMobile.current) return null

  return (
    <>
      {/* Glow blob */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,229,255,0.25) 0%, transparent 70%)',
          willChange: 'transform, opacity',
          mixBlendMode: 'screen',
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(0,229,255,0.5)',
          willChange: 'transform, opacity',
          transition: 'border-color 0.3s ease',
        }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#00e5ff',
          boxShadow: '0 0 12px 3px rgba(0,229,255,0.6)',
          willChange: 'transform, opacity',
        }}
      />
      {/* Hover text */}
      <div
        ref={textRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] text-brand-cyan font-semibold text-[10px] uppercase tracking-[0.15em]"
        style={{
          willChange: 'transform, opacity',
          transition: 'opacity 0.25s ease',
          textShadow: '0 0 8px rgba(0,229,255,0.6)',
        }}
      />
    </>
  )
}
