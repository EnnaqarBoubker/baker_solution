import { createContext, useContext, useRef, useCallback, useEffect, useState } from 'react'

const CursorContext = createContext(null)

// Shared cursor state – all values stored in refs for zero re-renders
export function CursorProvider({ children }) {
  const pos        = useRef({ x: 0, y: 0 })          // raw mouse
  const smoothPos  = useRef({ x: 0, y: 0 })          // lerp'd outer ring
  const velocity   = useRef({ x: 0, y: 0 })          // px/frame
  const speed      = useRef(0)
  const hoverData  = useRef({ active: false, text: '', scale: 1 }) // what we're hovering
  const visible    = useRef(true)
  const isMobile   = useRef(false)
  const idleTimer  = useRef(null)
  const isIdle     = useRef(false)

  // Normalised mouse in [-1, 1] for 3D parallax & shaders
  const normalised = useRef({ x: 0, y: 0 })
  const smoothNorm = useRef({ x: 0, y: 0 })

  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    // Use matchMedia for reliable detection — a device with a fine pointer
    // and hover capability is a desktop/laptop, even if it also has a touchscreen.
    const hasPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const touch = !hasPointer
    isMobile.current = touch
    setIsTouchDevice(touch)
  }, [])

  const setHover = useCallback((active, text = '', scale = 1.8) => {
    hoverData.current = { active, text, scale }
  }, [])

  useEffect(() => {
    if (isMobile.current) return

    const onMove = (e) => {
      const prevX = pos.current.x
      const prevY = pos.current.y
      pos.current.x = e.clientX
      pos.current.y = e.clientY
      velocity.current.x = e.clientX - prevX
      velocity.current.y = e.clientY - prevY
      speed.current = Math.sqrt(velocity.current.x ** 2 + velocity.current.y ** 2)

      // normalise to [-1,1]
      normalised.current.x =  (e.clientX / window.innerWidth)  * 2 - 1
      normalised.current.y = -(e.clientY / window.innerHeight) * 2 + 1

      visible.current = true
      isIdle.current = false

      // idle detector
      clearTimeout(idleTimer.current)
      idleTimer.current = setTimeout(() => { isIdle.current = true }, 3000)
    }

    const onLeave = () => { visible.current = false }
    const onEnter = () => { visible.current = true }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      clearTimeout(idleTimer.current)
    }
  }, [])

  // Mobile: device orientation parallax
  useEffect(() => {
    if (!isMobile.current) return
    const onOrientation = (e) => {
      const x = (e.gamma || 0) / 45   // [-1, 1]
      const y = (e.beta  || 0) / 45 - 1
      normalised.current.x = Math.max(-1, Math.min(1, x))
      normalised.current.y = Math.max(-1, Math.min(1, y))
    }
    window.addEventListener('deviceorientation', onOrientation, { passive: true })
    return () => window.removeEventListener('deviceorientation', onOrientation)
  }, [])

  const value = {
    pos, smoothPos, velocity, speed, hoverData, visible, isMobile,
    normalised, smoothNorm, isIdle, setHover, isTouchDevice,
  }

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
}

export function useCursor() {
  const ctx = useContext(CursorContext)
  if (!ctx) throw new Error('useCursor must be used within CursorProvider')
  return ctx
}
