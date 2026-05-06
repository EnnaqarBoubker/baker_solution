import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Ring } from '@react-three/drei'
import * as THREE from 'three'
import CameraParallax from '../../hooks/useCameraParallax'
import ParticleField from './ParticleField'
import Interactive3DObject from './Interactive3DObject'
import { useCursor } from '../../context/CursorContext'

function OrbitRing({ radius, rotationSpeed, color, opacity = 0.4 }) {
  const ringRef = useRef()
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.getElapsedTime() * rotationSpeed
      ringRef.current.rotation.z = state.clock.getElapsedTime() * rotationSpeed * 0.5
    }
  })
  return (
    <Ring ref={ringRef} args={[radius, radius + 0.02, 128]}>
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
    </Ring>
  )
}

function HoverBridge() {
  const { setHover } = useCursor()
  return (
    <mesh
      visible={false}
      position={[0, 0, 0]}
      onPointerOver={() => setHover(true, 'Drag', 2)}
      onPointerOut={() => setHover(false)}
    >
      <sphereGeometry args={[2, 16, 16]} />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
  )
}

function CursorReactiveRig() {
  const rigRef = useRef()
  const keyLightRef = useRef()
  const fillLightRef = useRef()
  const { smoothNorm } = useCursor()

  useFrame(() => {
    const nx = smoothNorm.current.x
    const ny = smoothNorm.current.y

    if (rigRef.current) {
      rigRef.current.rotation.y += (nx * 0.3 - rigRef.current.rotation.y) * 0.04
      rigRef.current.rotation.x += (-ny * 0.12 - rigRef.current.rotation.x) * 0.04
      rigRef.current.position.x += (nx * 0.35 - rigRef.current.position.x) * 0.035
      rigRef.current.position.y += (ny * 0.2 - rigRef.current.position.y) * 0.035
    }

    if (keyLightRef.current) {
      keyLightRef.current.position.x += (2.2 + nx * 2.5 - keyLightRef.current.position.x) * 0.06
      keyLightRef.current.position.y += (2.8 + ny * 1.8 - keyLightRef.current.position.y) * 0.06
    }

    if (fillLightRef.current) {
      fillLightRef.current.position.x += (-2.5 + nx * 1.8 - fillLightRef.current.position.x) * 0.05
      fillLightRef.current.position.y += (-2.0 + ny * 1.2 - fillLightRef.current.position.y) * 0.05
    }
  })

  return (
    <group ref={rigRef}>
      <pointLight ref={keyLightRef} position={[2.2, 2.8, 2.8]} intensity={1.25} color="#00e5ff" />
      <pointLight ref={fillLightRef} position={[-2.5, -2.0, -2.5]} intensity={0.95} color="#1d4ed8" />

      <ParticleField />
      <Interactive3DObject />
      <HoverBridge />

      <OrbitRing radius={2.4} rotationSpeed={0.3} color="#00e5ff" opacity={0.35} />
      <OrbitRing radius={3.0} rotationSpeed={-0.2} color="#0088ff" opacity={0.2} />
      <OrbitRing radius={3.6} rotationSpeed={0.15} color="#00e5ff" opacity={0.15} />
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <spotLight position={[0, 5, 0]} intensity={1.5} color="#00e5ff" angle={0.3} penumbra={1} />

      <Stars radius={80} depth={50} count={2000} factor={3} saturation={0} fade speed={0.5} />

      <CursorReactiveRig />

      <CameraParallax intensity={1.2} />
    </Canvas>
  )
}
