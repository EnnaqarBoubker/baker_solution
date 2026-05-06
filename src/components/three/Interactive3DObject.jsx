import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useCursor } from '../../context/CursorContext'

const LERP_ROT   = 0.04
const LERP_FLOAT = 0.02
const INERTIA    = 0.96

// Distortion wave shader — adds cursor-driven displacement to the vertex
const waveVertexChunk = `
  uniform float uTime;
  uniform vec2  uCursor;
  uniform float uDistortionStrength;
`

const waveVertexTransform = `
  float dist = length(position.xy - uCursor * 2.0);
  float wave = sin(dist * 4.0 - uTime * 3.0) * uDistortionStrength * smoothstep(3.0, 0.0, dist);
  transformed += normal * wave;
`

export default function Interactive3DObject() {
  const { smoothNorm, speed, isMobile } = useCursor()
  const meshRef     = useRef()
  const targetRot   = useRef({ x: 0, y: 0 })
  const currentRot  = useRef({ x: 0, y: 0 })
  const inertia     = useRef({ x: 0, y: 0 })
  const floatOffset = useRef(0)
  const matRef      = useRef()

  // Custom uniforms for distortion wave
  const uniforms = useMemo(() => ({
    uTime:              { value: 0 },
    uCursor:            { value: new THREE.Vector2(0, 0) },
    uDistortionStrength: { value: 0 },
  }), [])

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh) return

    const t = state.clock.getElapsedTime()
    const nx = smoothNorm.current.x
    const ny = smoothNorm.current.y

    // Target rotation toward cursor
    targetRot.current.y =  nx * 0.6
    targetRot.current.x = -ny * 0.4

    // Lerp with inertia
    const dx = targetRot.current.x - currentRot.current.x
    const dy = targetRot.current.y - currentRot.current.y
    inertia.current.x = inertia.current.x * INERTIA + dx * LERP_ROT
    inertia.current.y = inertia.current.y * INERTIA + dy * LERP_ROT
    currentRot.current.x += inertia.current.x
    currentRot.current.y += inertia.current.y

    mesh.rotation.x = currentRot.current.x + t * 0.1
    mesh.rotation.y = currentRot.current.y + t * 0.15

    // Floating bob
    const targetFloat = Math.sin(t * 1.2) * 0.2
    floatOffset.current += (targetFloat - floatOffset.current) * LERP_FLOAT
    mesh.position.y = floatOffset.current

    // Slight lateral sway toward cursor
    mesh.position.x += (nx * 0.2 - mesh.position.x) * 0.02
    mesh.position.z += (ny * 0.15 - mesh.position.z) * 0.02

    // Update distortion uniforms
    uniforms.uTime.value = t
    uniforms.uCursor.value.set(nx, ny)

    // Speed-based distortion strength (fades in when cursor is fast)
    const targetDistort = Math.min(speed.current * 0.003, 0.15)
    uniforms.uDistortionStrength.value +=
      (targetDistort - uniforms.uDistortionStrength.value) * 0.08
  })

  return (
    <Sphere ref={meshRef} args={[1.6, 128, 128]}>
      <MeshDistortMaterial
        ref={matRef}
        color="#0066aa"
        distort={isMobile.current ? 0.3 : 0.45}
        speed={2.5}
        roughness={0.1}
        metalness={0.85}
        emissive="#001a2e"
        emissiveIntensity={0.6}
        onBeforeCompile={(shader) => {
          // Inject custom uniforms
          shader.uniforms.uTime = uniforms.uTime
          shader.uniforms.uCursor = uniforms.uCursor
          shader.uniforms.uDistortionStrength = uniforms.uDistortionStrength

          // Prepend uniform declarations
          shader.vertexShader = waveVertexChunk + '\n' + shader.vertexShader

          // Insert displacement after #include <begin_vertex>
          shader.vertexShader = shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\n' + waveVertexTransform
          )
        }}
      />
    </Sphere>
  )
}
