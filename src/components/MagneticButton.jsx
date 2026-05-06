import { useRef, useCallback } from 'react'
import { useCursor } from '../context/CursorContext'

const MAGNETIC_RANGE = 80    // pixels
const MAGNETIC_FORCE = 0.35

/**
 * Wraps any element with magnetic hover pull + cursor integration.
 * Usage: <MagneticButton cursorText="View" as="a" href="/services" className="...">Text</MagneticButton>
 */
export default function MagneticButton({
  children,
  as: Tag = 'button',
  cursorText = '',
  cursorScale = 1.8,
  className = '',
  ...props
}) {
  const { setHover, pos, isMobile } = useCursor()
  const ref       = useRef(null)
  const rafRef    = useRef(null)
  const isHovered = useRef(false)

  const animateMagnetic = useCallback(() => {
    const el = ref.current
    if (!el || !isHovered.current) return

    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top  + rect.height / 2
    const dx = pos.current.x - cx
    const dy = pos.current.y - cy
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist < MAGNETIC_RANGE) {
      const force = (1 - dist / MAGNETIC_RANGE) * MAGNETIC_FORCE
      el.style.transform = `translate(${dx * force}px, ${dy * force}px)`
    } else {
      el.style.transform = 'translate(0, 0)'
    }

    rafRef.current = requestAnimationFrame(animateMagnetic)
  }, [pos])

  const onEnter = useCallback(() => {
    if (isMobile.current) return
    isHovered.current = true
    setHover(true, cursorText, cursorScale)
    rafRef.current = requestAnimationFrame(animateMagnetic)
  }, [setHover, cursorText, cursorScale, animateMagnetic, isMobile])

  const onLeave = useCallback(() => {
    if (isMobile.current) return
    isHovered.current = false
    cancelAnimationFrame(rafRef.current)
    setHover(false)
    if (ref.current) {
      ref.current.style.transform = 'translate(0, 0)'
      ref.current.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
      // Remove transition after it completes so it doesn't interfere with magnetic
      setTimeout(() => {
        if (ref.current) ref.current.style.transition = ''
      }, 500)
    }
  }, [setHover, isMobile])

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ willChange: 'transform' }}
      {...props}
    >
      {children}
    </Tag>
  )
}
