import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useCursor } from '../../context/CursorContext'

const PARTICLE_COUNT    = 600
const SPREAD            = 18
const CURSOR_RADIUS     = 2.5
const PUSH_STRENGTH     = 1.5
const RETURN_SPEED      = 0.02

export default function ParticleField() {
  const { smoothNorm, isMobile } = useCursor()
  const pointsRef = useRef()

  const { positions, originals, sizes } = useMemo(() => {
    const count = isMobile.current ? 200 : PARTICLE_COUNT
    const pos  = new Float32Array(count * 3)
    const orig = new Float32Array(count * 3)
    const sz   = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * SPREAD
      const y = (Math.random() - 0.5) * SPREAD
      const z = (Math.random() - 0.5) * SPREAD

      pos[i * 3]     = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z
      orig[i * 3]     = x
      orig[i * 3 + 1] = y
      orig[i * 3 + 2] = z
      sz[i] = 0.02 + Math.random() * 0.04
    }
    return { positions: pos, originals: orig, sizes: sz }
  }, [isMobile])

  useFrame((state) => {
    if (!pointsRef.current) return
    const geo = pointsRef.current.geometry
    const posAttr = geo.attributes.position
    const arr = posAttr.array
    const count = arr.length / 3

    // Convert normalised cursor to world-ish coords
    const cx = smoothNorm.current.x * 6
    const cy = smoothNorm.current.y * 4

    const t = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const iy = i * 3 + 1
      const iz = i * 3 + 2

      const ox = originals[ix]
      const oy = originals[iy]

      // Distance from cursor in XY plane
      const dx = arr[ix] - cx
      const dy = arr[iy] - cy
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < CURSOR_RADIUS) {
        // Push away from cursor
        const force = (1 - dist / CURSOR_RADIUS) * PUSH_STRENGTH
        const angle = Math.atan2(dy, dx)
        arr[ix] += Math.cos(angle) * force * 0.06
        arr[iy] += Math.sin(angle) * force * 0.06
      }

      // Slowly return to original
      arr[ix] += (ox - arr[ix]) * RETURN_SPEED
      arr[iy] += (oy - arr[iy]) * RETURN_SPEED
      arr[iz] += (originals[iz] - arr[iz]) * RETURN_SPEED

      // Subtle idle float
      arr[iy] += Math.sin(t * 0.4 + i * 0.1) * 0.001
    }

    posAttr.needsUpdate = true

    // Slow global rotation
    pointsRef.current.rotation.y = t * 0.015
  })

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    return g
  }, [positions, sizes])

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        color="#00e5ff"
        size={0.05}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
