import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Icosahedron, MeshDistortMaterial, Float } from '@react-three/drei'

function Shape() {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.2
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.3
    }
  })
  return (
    <Float speed={3} floatIntensity={1}>
      <Icosahedron ref={ref} args={[1, 1]}>
        <MeshDistortMaterial
          color="#0066aa"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.9}
          emissive="#001a2e"
          emissiveIntensity={0.5}
          wireframe={false}
        />
      </Icosahedron>
    </Float>
  )
}

export default function AccentScene({ height = 300 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 50 }}
      style={{ width: '100%', height }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} intensity={1.5} color="#00e5ff" />
      <pointLight position={[-2, -2, -2]} intensity={1} color="#0044aa" />
      <Shape />
    </Canvas>
  )
}
