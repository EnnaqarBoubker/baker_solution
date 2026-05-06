import { useCallback } from 'react'
import { useCursor } from '../context/CursorContext'

/**
 * Returns { onMouseEnter, onMouseLeave } props to attach to any element
 * so the custom cursor reacts on hover.
 *
 * Usage: <div {...cursorHandlers('View', 2)}>...</div>
 */
export default function useCursorHover(text = '', scale = 1.6) {
  const { setHover, isMobile } = useCursor()

  const onMouseEnter = useCallback(() => {
    if (!isMobile.current) setHover(true, text, scale)
  }, [setHover, text, scale, isMobile])

  const onMouseLeave = useCallback(() => {
    if (!isMobile.current) setHover(false)
  }, [setHover, isMobile])

  return { onMouseEnter, onMouseLeave }
}
