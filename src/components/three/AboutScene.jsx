import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Torus, Icosahedron, Float, MeshDistortMaterial, Stars } from '@react-three/drei'
import * as THREE from 'three'

/* ── Orbiting ring with a glowing satellite dot ─────────────── */
function OrbitRing({ radius, speed, rotX = 0, rotZ = 0, color, dotSize = 0.055 }) {
  const groupRef = useRef()
  const dotRef   = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) groupRef.current.rotation.y = t * speed
    if (dotRef.current) {
      dotRef.current.position.x = Math.cos(t * speed * 2) * radius
      dotRef.current.position.z = Math.sin(t * speed * 2) * radius
    }
  })

  return (
    <group rotation={[rotX, 0, rotZ]}>
      {/* ring */}
      <group ref={groupRef}>
        <Torus args={[radius, 0.013, 16, 120]}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.7}
            transparent
            opacity={0.5}
          />
        </Torus>
      </group>
      {/* satellite */}
      <mesh ref={dotRef} position={[radius, 0, 0]}>
        <sphereGeometry args={[dotSize, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
      </mesh>
    </group>
  )
}

/* ── Central core shape ─────────────────────────────────────── */
function Core() {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.x = t * 0.13
      ref.current.rotation.y = t * 0.19
    }
  })
  return (
    <Float speed={1.8} floatIntensity={0.4} rotationIntensity={0}>
      <Icosahedron ref={ref} args={[0.72, 1]}>
        <MeshDistortMaterial
          color="#001933"
          distort={0.25}
          speed={2.5}
          roughness={0.05}
          metalness={1}
          emissive="#003399"
          emissiveIntensity={0.55}
        />
      </Icosahedron>
    </Float>
  )
}

/* ── Floating ambient particles ─────────────────────────────── */
function Particles({ count = 90 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r     = 2.2 + Math.random() * 1.8
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.042} color="#00e5ff" sizeAttenuation transparent opacity={0.65} />
    </points>
  )
}

/* ── Scene export ────────────────────────────────────────────── */
export default function AboutScene({ height = 520 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 48 }}
      style={{ width: '100%', height }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 3, 3]}   intensity={2.2} color="#00e5ff" />
      <pointLight position={[-3, -2, -3]} intensity={1.6} color="#2255cc" />
      <pointLight position={[0, -4, 2]}  intensity={0.8} color="#6366f1" />

      <Core />

      <OrbitRing radius={1.45} speed={0.38}  rotX={0}            rotZ={0}            color="#00e5ff" />
      <OrbitRing radius={1.9}  speed={-0.22} rotX={Math.PI / 3}  rotZ={Math.PI / 6}  color="#3b82f6" dotSize={0.05} />
      <OrbitRing radius={2.35} speed={0.14}  rotX={Math.PI / 2}  rotZ={Math.PI / 4}  color="#6366f1" dotSize={0.044} />

      <Particles count={90} />
      <Stars radius={28} depth={40} count={500} factor={2} saturation={0} fade speed={0.4} />
    </Canvas>
  )
}



