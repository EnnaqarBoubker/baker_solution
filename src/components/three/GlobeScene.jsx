import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { useCursor } from '../../context/CursorContext'
import {
  FaLaravel, FaPhp, FaJsSquare, FaHtml5, FaCss3Alt,
  FaBootstrap, FaNodeJs, FaReact, FaVuejs,
  FaGitAlt, FaGithub, FaDatabase, FaRobot
} from 'react-icons/fa'
import { SiTailwindcss, SiExpress } from 'react-icons/si'

const WIREFRAME_COUNT = 48
const PARTICLE_COUNT = 200
const LERP = 0.04

const TECH_ICONS = [
  { name: 'Laravel',    Icon: FaLaravel,     color: '#FF2D20' },
  { name: 'PHP',        Icon: FaPhp,         color: '#777BB4' },
  { name: 'JavaScript', Icon: FaJsSquare,    color: '#F7DF1E' },
  { name: 'HTML5',      Icon: FaHtml5,       color: '#E34F26' },
  { name: 'CSS3',       Icon: FaCss3Alt,     color: '#1572B6' },
  { name: 'Tailwind',   Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Bootstrap',  Icon: FaBootstrap,   color: '#7952B3' },
  { name: 'Node.js',    Icon: FaNodeJs,      color: '#339933' },
  { name: 'Express',    Icon: SiExpress,     color: '#ffffff' },
  { name: 'React',      Icon: FaReact,       color: '#61DAFB' },
  { name: 'Vue.js',     Icon: FaVuejs,       color: '#4FC08D' },
  { name: 'Git',        Icon: FaGitAlt,      color: '#F05032' },
  { name: 'GitHub',     Icon: FaGithub,      color: '#ffffff' },
  { name: 'SQL',        Icon: FaDatabase,    color: '#4479A1' },
  { name: 'AI',         Icon: FaRobot,       color: '#00e5ff' },
]

// Evenly distributed positions on sphere using fibonacci
function fibonacciSphere(count, radius) {
  const points = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i
    points.push(new THREE.Vector3(
      Math.cos(theta) * r * radius,
      y * radius,
      Math.sin(theta) * r * radius
    ))
  }
  return points
}

function TechIcon3D({ position, icon, index }) {
  const groupRef = useRef()
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, [])
  const { Icon, name, color } = icon

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime()
      groupRef.current.position.y = position.y + Math.sin(t * 0.7 + floatOffset) * 0.06
    }
  })

  return (
    <group ref={groupRef} position={[position.x, position.y, position.z]}>
      <Html
        center
        distanceFactor={6}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
        occlude={false}
      >
        <div
          className="flex flex-col items-center gap-1"
          style={{ filter: `drop-shadow(0 0 12px ${color}66)` }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'rgba(11, 29, 58, 0.85)',
              border: `2px solid ${color}88`,
              boxShadow: `0 0 20px ${color}33, inset 0 0 15px ${color}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon size={28} color={color} />
          </div>
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              color: '#ffffffcc',
              textShadow: `0 0 8px ${color}55`,
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
            }}
          >
            {name}
          </span>
        </div>
      </Html>
    </group>
  )
}

function TechIcons() {
  const positions = useMemo(() => fibonacciSphere(TECH_ICONS.length, 2.6), [])

  return (
    <group>
      {TECH_ICONS.map((icon, i) => (
        <TechIcon3D
          key={icon.name}
          position={positions[i]}
          icon={icon}
          index={i}
        />
      ))}
    </group>
  )
}

function ConnectionLines() {
  const positions = useMemo(() => fibonacciSphere(TECH_ICONS.length, 2.6), [])

  const lines = useMemo(() => {
    const result = []
    const threshold = 2.8
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dist = positions[i].distanceTo(positions[j])
        if (dist < threshold) {
          result.push([positions[i], positions[j], dist / threshold])
        }
      }
    }
    return result
  }, [positions])

  return (
    <group>
      {lines.map((pair, i) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([pair[0], pair[1]])
        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial
              color="#00e5ff"
              transparent
              opacity={0.08 * (1 - pair[2])}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </line>
        )
      })}
    </group>
  )
}

function CursorDrivenGroup({ children }) {
  const { smoothNorm, normalised, speed } = useCursor()
  const groupRef = useRef()
  const targetRot = useRef({ x: 0, y: 0 })
  const currentRot = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()

    // Lerp smoothNorm toward normalised
    smoothNorm.current.x += (normalised.current.x - smoothNorm.current.x) * LERP
    smoothNorm.current.y += (normalised.current.y - smoothNorm.current.y) * LERP

    const nx = smoothNorm.current.x
    const ny = smoothNorm.current.y

    // Cursor drives rotation — larger range for satisfying control
    targetRot.current.y = nx * 1.2 + t * 0.06
    targetRot.current.x = -ny * 0.8 + Math.sin(t * 0.05) * 0.1

    // Smooth lerp to target
    currentRot.current.x += (targetRot.current.x - currentRot.current.x) * 0.06
    currentRot.current.y += (targetRot.current.y - currentRot.current.y) * 0.06

    groupRef.current.rotation.x = currentRot.current.x
    groupRef.current.rotation.y = currentRot.current.y

    // Subtle position shift toward cursor
    groupRef.current.position.x += (nx * 0.3 - groupRef.current.position.x) * 0.03
    groupRef.current.position.y += (ny * 0.2 - groupRef.current.position.y) * 0.03
  })

  return <group ref={groupRef}>{children}</group>
}

function WireframeGlobe() {
  const groupRef = useRef()

  useFrame(() => {
    // Rotation is now handled by CursorDrivenGroup
  })

  const lines = useMemo(() => {
    const result = []
    const radius = 2.2

    // Latitude lines
    for (let i = 0; i < 12; i++) {
      const phi = (i / 12) * Math.PI
      const points = []
      for (let j = 0; j <= WIREFRAME_COUNT; j++) {
        const theta = (j / WIREFRAME_COUNT) * Math.PI * 2
        points.push(
          new THREE.Vector3(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
          )
        )
      }
      result.push(points)
    }

    // Longitude lines
    for (let i = 0; i < 18; i++) {
      const theta = (i / 18) * Math.PI * 2
      const points = []
      for (let j = 0; j <= WIREFRAME_COUNT; j++) {
        const phi = (j / WIREFRAME_COUNT) * Math.PI
        points.push(
          new THREE.Vector3(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
          )
        )
      }
      result.push(points)
    }

    return result
  }, [])

  return (
    <group ref={groupRef}>
      {lines.map((points, i) => {
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial
              color="#00e5ff"
              transparent
              opacity={0.12}
              depthWrite={false}
            />
          </line>
        )
      })}
    </group>
  )
}

function GlobeParticles() {
  const pointsRef = useRef()

  const { positions, sizes } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3)
    const sz = new Float32Array(PARTICLE_COUNT)
    const radius = 2.2

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const r = radius + (Math.random() - 0.5) * 0.3

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.cos(phi)
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      sz[i] = 0.01 + Math.random() * 0.03
    }
    return { positions: pos, sizes: sz }
  }, [])

  useFrame(() => {
    // Rotation handled by parent CursorDrivenGroup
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
        size={0.04}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function OrbitDot({ radius, speed, size = 0.06, color = '#00e5ff' }) {
  const ref = useRef()
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime() * speed + offset
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.z = Math.sin(t) * radius
      ref.current.position.y = Math.sin(t * 0.5) * 0.3
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.8} />
    </mesh>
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
      <sphereGeometry args={[3.5, 16, 16]} />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
  )
}

export default function GlobeScene({ height = 500 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[3, 3, 3]} intensity={1.5} color="#00e5ff" />
      <pointLight position={[-3, -3, -3]} intensity={0.8} color="#0044aa" />

      <CursorDrivenGroup>
        <Float speed={1.5} floatIntensity={0.3}>
          <WireframeGlobe />
          <GlobeParticles />
          <TechIcons />
          <ConnectionLines />
        </Float>

        <OrbitDot radius={3.2} speed={0.35} size={0.04} color="#00e5ff" />
        <OrbitDot radius={3.5} speed={-0.25} size={0.03} color="#0088ff" />
        <OrbitDot radius={3.0} speed={0.45} size={0.03} color="#00ccff" />
      </CursorDrivenGroup>

      <HoverBridge />
    </Canvas>
  )
}
