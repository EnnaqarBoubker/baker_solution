import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ─── Animated wireframe shape per service ─── */
function ServiceOrb({ position, geoType, color, speed, phase }) {
  const groupRef = useRef()
  const meshRef  = useRef()

  const geometry = useMemo(() => {
    switch (geoType) {
      case 'icosa':  return new THREE.IcosahedronGeometry(1.0, 0)
      case 'torus':  return new THREE.TorusGeometry(0.85, 0.22, 8, 16)
      case 'octa':   return new THREE.OctahedronGeometry(1.05, 0)
      case 'dodeca': return new THREE.DodecahedronGeometry(0.95, 0)
      default:       return new THREE.OctahedronGeometry(1.0, 0)
    }
  }, [geoType])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.55 + phase) * 0.35
    }
    if (meshRef.current) {
      meshRef.current.rotation.x = t * speed * 0.6
      meshRef.current.rotation.y = t * speed
      meshRef.current.rotation.z = t * speed * 0.4
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* wireframe outer shell */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial color={color} wireframe transparent opacity={0.55} />
      </mesh>
      {/* solid inner for subtle depth glow */}
      <mesh geometry={geometry} scale={0.9}>
        <meshBasicMaterial color={color} transparent opacity={0.07} />
      </mesh>
    </group>
  )
}

/* ─── Pulsing energy ring around each orb ─── */
function EnergyRing({ position, color, radius, speed, tiltOffset = 0 }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.rotation.x = Math.PI / 2 + Math.sin(t * speed * 0.5 + tiltOffset) * 0.4
    ref.current.rotation.z = t * speed * 0.45
    ref.current.material.opacity = 0.12 + Math.abs(Math.sin(t * 1.3 + tiltOffset)) * 0.1
  })

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, 0.012, 6, 72]} />
      <meshBasicMaterial color={color} transparent opacity={0.15} />
    </mesh>
  )
}

/* ─── Secondary inner energy ring (counter-rotating) ─── */
function InnerRing({ position, color, radius, speed, tiltOffset = 0 }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.rotation.x = Math.PI / 3 + Math.cos(t * speed * 0.4 + tiltOffset) * 0.3
    ref.current.rotation.y = t * speed * -0.5
    ref.current.material.opacity = 0.08 + Math.abs(Math.cos(t * 0.9 + tiltOffset)) * 0.07
  })

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, 0.008, 4, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.1} />
    </mesh>
  )
}

/* ─── Floating ambient particles ─── */
function AmbientParticles() {
  const pointsRef = useRef()

  const { positions, speeds } = useMemo(() => {
    const count = 200
    const pos  = new Float32Array(count * 3)
    const spd  = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
      spd[i] = 0.2 + Math.random() * 0.6
    }
    return { positions: pos, speeds: spd }
  }, [])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const posAttr = pointsRef.current.geometry.attributes.position
    const t = clock.getElapsedTime()
    for (let i = 0; i < posAttr.count; i++) {
      posAttr.array[i * 3 + 1] += Math.sin(t * speeds[i] * 0.4 + i * 0.2) * 0.0012
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00e5ff" transparent opacity={0.38} sizeAttenuation />
    </points>
  )
}

/* ─── Perspective grid floor ─── */
function GridFloor() {
  const ref = useRef()

  const geometry = useMemo(() => {
    const segs = []
    const cols = 24, rows = 20, w = 30, d = 14
    for (let i = 0; i <= rows; i++) {
      const z = -d / 2 + (i / rows) * d
      segs.push(-w / 2, 0, z, w / 2, 0, z)
    }
    for (let i = 0; i <= cols; i++) {
      const x = -w / 2 + (i / cols) * w
      segs.push(x, 0, -d / 2, x, 0, d / 2)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3))
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = 0.065 + Math.sin(clock.getElapsedTime() * 0.4) * 0.015
    }
  })

  return (
    <lineSegments ref={ref} geometry={geometry} position={[0, -4.8, 0]}>
      <lineBasicMaterial color="#00e5ff" transparent opacity={0.07} />
    </lineSegments>
  )
}

/* ─── Glowing beams connecting the service orbs ─── */
function ConnectionBeams() {
  const ref = useRef()

  const geometry = useMemo(() => {
    const pts = [
      -6,  0.5, -2,   -2, -0.3, -1,
      -2, -0.3, -1,    2,  0.4, -2,
       2,  0.4, -2,    6, -0.2, -1,
    ]
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = 0.1 + Math.sin(clock.getElapsedTime() * 1.4) * 0.05
    }
  })

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#00e5ff" transparent opacity={0.12} />
    </lineSegments>
  )
}

/* ─── Scanning horizontal beam sweep ─── */
function ScanBeam() {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.position.y = Math.sin(t * 0.35) * 3.5
    ref.current.material.opacity = 0.03 + Math.abs(Math.sin(t * 0.35)) * 0.04
  })

  const geometry = useMemo(() => {
    const pts = [-14, 0, 0, 14, 0, 0]
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return geo
  }, [])

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#00e5ff" transparent opacity={0.05} linewidth={2} />
    </lineSegments>
  )
}

/* ─── Large slow-spinning ambient ring ─── */
function AmbienceRing({ radius, colorHex, speedX, speedY }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.rotation.x = t * speedX
    ref.current.rotation.y = t * speedY
    ref.current.material.opacity = 0.04 + Math.sin(t * 0.5) * 0.015
  })

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.008, 4, 120]} />
      <meshBasicMaterial color={colorHex} transparent opacity={0.05} />
    </mesh>
  )
}

/* ─── Main export ─── */
export default function ServicesScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 12], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.05} />
      <pointLight position={[-7,  5,  5]} intensity={4}   color="#00e5ff" />
      <pointLight position={[ 7,  5,  5]} intensity={3}   color="#0055ff" />
      <pointLight position={[ 0, -3,  8]} intensity={1.5} color="#7c3aed" />

      {/* 4 service shapes — icosahedron / torus / octahedron / dodecahedron */}
      <ServiceOrb position={[-6,  0.5, -2]} geoType="icosa"  color="#00e5ff" speed={0.40} phase={0}   />
      <ServiceOrb position={[-2, -0.3, -1]} geoType="torus"  color="#8b5cf6" speed={0.30} phase={1.5} />
      <ServiceOrb position={[ 2,  0.4, -2]} geoType="octa"   color="#00e5ff" speed={0.50} phase={3}   />
      <ServiceOrb position={[ 6, -0.2, -1]} geoType="dodeca" color="#22d3ee" speed={0.35} phase={4.5} />

      {/* outer energy rings */}
      <EnergyRing position={[-6,  0.5, -2]} color="#00e5ff" radius={1.55} speed={0.40}  tiltOffset={0}   />
      <EnergyRing position={[-2, -0.3, -1]} color="#8b5cf6" radius={1.40} speed={-0.35} tiltOffset={1.5} />
      <EnergyRing position={[ 2,  0.4, -2]} color="#00e5ff" radius={1.55} speed={0.45}  tiltOffset={3}   />
      <EnergyRing position={[ 6, -0.2, -1]} color="#22d3ee" radius={1.45} speed={-0.30} tiltOffset={4.5} />

      {/* inner counter-rotating rings */}
      <InnerRing position={[-6,  0.5, -2]} color="#00e5ff" radius={1.05} speed={0.55}  tiltOffset={0.8} />
      <InnerRing position={[-2, -0.3, -1]} color="#a78bfa" radius={0.95} speed={-0.45} tiltOffset={2.2} />
      <InnerRing position={[ 2,  0.4, -2]} color="#00e5ff" radius={1.05} speed={0.60}  tiltOffset={3.6} />
      <InnerRing position={[ 6, -0.2, -1]} color="#67e8f9" radius={1.00} speed={-0.40} tiltOffset={5.1} />

      <AmbientParticles />
      <ConnectionBeams />
      <ScanBeam />
      <GridFloor />

      <AmbienceRing radius={8.5}  colorHex="#0055ff" speedX={0.04}  speedY={0.03}  />
      <AmbienceRing radius={11.0} colorHex="#00e5ff" speedX={-0.025} speedY={0.02} />
    </Canvas>
  )
}
