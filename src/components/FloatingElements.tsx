import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'

// Theme colors
const PURPLE = '#885ede'
const CYAN = '#46efef'

export function FloatingElements() {
  return (
    <>
      {/* Wireframe diamond - Strategy section */}
      {/* <WireframeDiamond position={[-6, 2, -1]} scale={0.4} color={CYAN} /> */}
      
      {/* Wireframe diamond - Development section */}
      <WireframeDiamond position={[8.5, -2.5, 0]} scale={0.5} color={PURPLE} />
      
      {/* Code panels floating in space */}
      <CodePanel position={[5, 3, -3]} rotation={[0, -0.3, 0.1]} />
      {/* <CodePanel position={[-7, 1, -2]} rotation={[0, 0.4, -0.1]} small /> */}
      
      {/* Floating particles and dust - MORE particles */}
      {/* <SpaceDust count={1500} /> */}
      <SpaceDust count={1000} spread={40} />
      
      {/* Additional floating particles */}
      <FloatingParticles />
      
      {/* Small asteroids/rocks */}
      <Asteroid position={[-7, -3, -2]} scale={0.15} />
      <Asteroid position={[7, -3, -1]} scale={0.2} />
      <Asteroid position={[-3, -4, 1]} scale={0.12} />
      <Asteroid position={[3, 4, -4]} scale={0.18} />
    </>
  )
}

function WireframeDiamond({ position, scale, color = CYAN }: { position: [number, number, number], scale: number, color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.5
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2
    }
    if (glowRef.current) {
      glowRef.current.rotation.y = t * 0.5
      glowRef.current.rotation.x = Math.sin(t * 0.3) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position} scale={scale}>
        {/* Wireframe octahedron (diamond shape) */}
        <mesh ref={meshRef}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={color}
            wireframe
            emissive={color}
            emissiveIntensity={1.5}
          />
        </mesh>
        
        {/* Inner glow */}
        <mesh ref={glowRef} scale={0.8}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.2}
            emissive={color}
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Point light for glow effect */}
        <pointLight color={color} intensity={1} distance={4} />
      </group>
    </Float>
  )
}

function CodePanel({ 
  position, 
  rotation, 
  small = false 
}: { 
  position: [number, number, number], 
  rotation: [number, number, number],
  small?: boolean 
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.1
    }
  })

  const width = small ? 1.2 : 1.8
  const height = small ? 0.8 : 1.2

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef} position={position} rotation={rotation}>
        {/* Panel background */}
        <mesh>
          <planeGeometry args={[width, height]} />
          <meshStandardMaterial
            color="#0a1628"
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Panel border */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[width + 0.05, height + 0.05]} />
          <meshStandardMaterial
            color={PURPLE}
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Code lines simulation */}
        {Array.from({ length: small ? 4 : 6 }).map((_, i) => (
          <mesh 
            key={i} 
            position={[-width/2 + 0.15 + (Math.random() * 0.1), height/2 - 0.15 - i * 0.15, 0.02]}
          >
            <planeGeometry args={[0.3 + Math.random() * 0.4, 0.05]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? PURPLE : i % 2 === 0 ? CYAN : '#a17ef5'}
              emissive={i % 3 === 0 ? PURPLE : i % 2 === 0 ? CYAN : '#a17ef5'}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}

        {/* Terminal header dots */}
        {[-0.1, 0, 0.1].map((x, i) => (
          <mesh key={i} position={[-width/2 + 0.2 + x * 0.8, height/2 - 0.08, 0.02]}>
            <circleGeometry args={[0.025, 16]} />
            <meshStandardMaterial
              color={['#ef4444', '#eab308', '#22c55e'][i]}
              emissive={['#ef4444', '#eab308', '#22c55e'][i]}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function SpaceDust({ count = 500, spread = 30 }: { count?: number, spread?: number }) {
  const particlesRef = useRef<THREE.Points>(null)
  
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const purpleColor = new THREE.Color(PURPLE)
    const cyanColor = new THREE.Color(CYAN)
    
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread - 5
      
      // Varying colors between purple and cyan
      const t = Math.random()
      const color = t > 0.5 ? purpleColor : cyanColor
      col[i * 3] = color.r * (0.7 + Math.random() * 0.3)
      col[i * 3 + 1] = color.g * (0.7 + Math.random() * 0.3)
      col[i * 3 + 2] = color.b * (0.7 + Math.random() * 0.3)
    }
    
    return [pos, col]
  }, [count, spread])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.02
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  
  const particleCount = 800
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    const col = new Float32Array(particleCount * 3)
    const purpleColor = new THREE.Color(PURPLE)
    const cyanColor = new THREE.Color(CYAN)
    
    for (let i = 0; i < particleCount; i++) {
      // Spread throughout the scene
      pos[i * 3] = (Math.random() - 0.5) * 50
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 10
      
      const color = Math.random() > 0.5 ? purpleColor : cyanColor
      col[i * 3] = color.r
      col[i * 3 + 1] = color.g
      col[i * 3 + 2] = color.b
    }
    
    return [pos, col]
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.01
      particlesRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.02
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        {/* <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        /> */}
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  )
}

function Asteroid({ position, scale }: { position: [number, number, number], scale: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.3
      meshRef.current.rotation.y = t * 0.2
    }
  })

  return (
    <Float speed={0.8} rotationIntensity={0.5} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#374151"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
    </Float>
  )
}
