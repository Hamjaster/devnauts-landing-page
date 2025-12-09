import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'

// Custom astronaut model built with primitives
export function Astronaut() {
  const groupRef = useRef<THREE.Group>(null)
  const visorRef = useRef<THREE.Mesh>(null)
  const armRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (groupRef.current) {
      // Subtle floating animation
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.1
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.05 - 0.3
    }
    
    if (visorRef.current) {
      // Visor glow pulse
      const material = visorRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.2
    }

    if (armRef.current) {
      // Arm reaching towards portal
      armRef.current.rotation.x = Math.sin(t * 0.8) * 0.1 - 0.5
      armRef.current.rotation.z = Math.sin(t * 0.6) * 0.05 + 0.3
    }
  })

  const suitMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2a2a3a',
    metalness: 0.3,
    roughness: 0.7,
  }), [])

  const accentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#14b8a6',
    emissive: '#14b8a6',
    emissiveIntensity: 0.5,
    metalness: 0.8,
    roughness: 0.2,
  }), [])

  const helmetMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a1a2a',
    metalness: 0.5,
    roughness: 0.3,
  }), [])

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} position={[4, -0.5, 1]} rotation={[0, -0.3, 0]} scale={0.8}>
        {/* Helmet */}
        <group position={[0, 1.8, 0]}>
          {/* Main helmet sphere */}
          <mesh>
            <sphereGeometry args={[0.6, 32, 32]} />
            <primitive object={helmetMaterial} attach="material" />
          </mesh>
          
          {/* Visor */}
          <mesh ref={visorRef} position={[0, 0, 0.3]} rotation={[0, 0, 0]}>
            <sphereGeometry args={[0.45, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={0.5}
              metalness={1}
              roughness={0}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Helmet rim */}
          <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.55, 0.08, 16, 32]} />
            <primitive object={accentMaterial} attach="material" />
          </mesh>
        </group>

        {/* Torso */}
        <group position={[0, 0.7, 0]}>
          {/* Main body */}
          <mesh>
            <capsuleGeometry args={[0.5, 0.8, 8, 16]} />
            <primitive object={suitMaterial} attach="material" />
          </mesh>

          {/* Chest panel */}
          <mesh position={[0, 0.1, 0.45]}>
            <boxGeometry args={[0.5, 0.4, 0.1]} />
            <meshStandardMaterial
              color="#1a1a2a"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Chest lights */}
          {[-0.15, 0, 0.15].map((x, i) => (
            <mesh key={i} position={[x, 0.2, 0.52]}>
              <sphereGeometry args={[0.03, 16, 16]} />
              <meshStandardMaterial
                color={i === 1 ? '#00e5ff' : '#14b8a6'}
                emissive={i === 1 ? '#00e5ff' : '#14b8a6'}
                emissiveIntensity={2}
              />
            </mesh>
          ))}

          {/* Backpack */}
          <mesh position={[0, 0, -0.5]}>
            <boxGeometry args={[0.6, 0.8, 0.3]} />
            <primitive object={suitMaterial} attach="material" />
          </mesh>
          
          {/* Backpack details */}
          <mesh position={[0, 0.2, -0.67]}>
            <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} />
            <primitive object={accentMaterial} attach="material" />
          </mesh>
        </group>

        {/* Left Arm (reaching towards portal) */}
        <group ref={armRef} position={[-0.7, 0.9, 0]}>
          {/* Upper arm */}
          <mesh rotation={[0, 0, 0.3]}>
            <capsuleGeometry args={[0.15, 0.5, 8, 16]} />
            <primitive object={suitMaterial} attach="material" />
          </mesh>
          
          {/* Lower arm */}
          <group position={[-0.4, -0.3, 0.3]} rotation={[-0.5, 0, 0.5]}>
            <mesh>
              <capsuleGeometry args={[0.12, 0.5, 8, 16]} />
              <primitive object={suitMaterial} attach="material" />
            </mesh>
            
            {/* Glove */}
            <mesh position={[0, -0.4, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <primitive object={helmetMaterial} attach="material" />
            </mesh>
          </group>

          {/* Shoulder accent */}
          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <primitive object={accentMaterial} attach="material" />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.7, 0.9, 0]}>
          <mesh rotation={[0, 0, -0.2]}>
            <capsuleGeometry args={[0.15, 0.5, 8, 16]} />
            <primitive object={suitMaterial} attach="material" />
          </mesh>
          
          <group position={[0.2, -0.5, 0]} rotation={[0.3, 0, -0.3]}>
            <mesh>
              <capsuleGeometry args={[0.12, 0.5, 8, 16]} />
              <primitive object={suitMaterial} attach="material" />
            </mesh>
            
            <mesh position={[0, -0.4, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <primitive object={helmetMaterial} attach="material" />
            </mesh>
          </group>

          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <primitive object={accentMaterial} attach="material" />
          </mesh>
        </group>

        {/* Legs */}
        {[-0.25, 0.25].map((x, i) => (
          <group key={i} position={[x, -0.3, 0]}>
            {/* Upper leg */}
            <mesh>
              <capsuleGeometry args={[0.18, 0.5, 8, 16]} />
              <primitive object={suitMaterial} attach="material" />
            </mesh>
            
            {/* Lower leg */}
            <mesh position={[0, -0.6, 0]}>
              <capsuleGeometry args={[0.15, 0.5, 8, 16]} />
              <primitive object={suitMaterial} attach="material" />
            </mesh>
            
            {/* Boot */}
            <mesh position={[0, -1.1, 0.1]}>
              <boxGeometry args={[0.25, 0.25, 0.4]} />
              <primitive object={helmetMaterial} attach="material" />
            </mesh>

            {/* Boot accent */}
            <mesh position={[0, -1.0, 0.1]}>
              <boxGeometry args={[0.27, 0.05, 0.42]} />
              <primitive object={accentMaterial} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Belt */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.45, 0.08, 8, 32]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
      </group>
    </Float>
  )
}

