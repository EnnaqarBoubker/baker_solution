import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useCursor } from '../context/CursorContext'

const LERP      = 0.04    // smooth factor for camera
const AMOUNT_X  = 0.6     // max X offset
const AMOUNT_Y  = 0.4     // max Y offset

/**
 * Drop this component inside a <Canvas> to get cursor-driven camera parallax.
 * Works on desktop (mouse) and mobile (device orientation) via shared normalised coords.
 */
export default function CameraParallax({ intensity = 1 }) {
  const { smoothNorm, normalised } = useCursor()
  const { camera } = useThree()
  const basePos = useRef(null)

  useFrame(() => {
    if (!basePos.current) {
      basePos.current = { x: camera.position.x, y: camera.position.y, z: camera.position.z }
    }

    // Lerp the smoothNorm toward raw normalised for frame-independent smoothing
    smoothNorm.current.x += (normalised.current.x - smoothNorm.current.x) * LERP
    smoothNorm.current.y += (normalised.current.y - smoothNorm.current.y) * LERP

    const targetX = basePos.current.x + smoothNorm.current.x * AMOUNT_X * intensity
    const targetY = basePos.current.y + smoothNorm.current.y * AMOUNT_Y * intensity

    camera.position.x += (targetX - camera.position.x) * 0.06
    camera.position.y += (targetY - camera.position.y) * 0.06

    // Look at scene center with slight vertical offset
    camera.lookAt(0, 0, 0)
  })

  return null
}
