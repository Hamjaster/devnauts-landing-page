import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'

// Theme colors
const PURPLE = '#885ede'
const CYAN = '#46efef'

export function Planets() {
  return (
    <>
      <Saturn position={[-7, 2.5, -10]} scale={0.5} />
      <GasPlanet position={[-8, -2, -12]} scale={0.7} color="#4a3a6b" />
      <SmallPlanet position={[8, 3, -14]} scale={0.35} color="#2a3a5c" />
      <SmallPlanet position={[-4, -3.5, -8]} scale={0.2} color="#3a2a4a" />
      <SmallPlanet position={[7, -2.5, -10]} scale={0.25} color="#2a3a4a" />
      <Moon position={[9, 1.5, -6]} scale={0.12} />
      <Moon position={[-9, 0.5, -7]} scale={0.18} />
    </>
  )
}

function Saturn({ position, scale }: { position: [number, number, number], scale: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = Math.sin(t * 0.2) * 0.05
    }
  })

  return (
    <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Planet body */}
        <mesh>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial
            color="#5a4a6a"
            metalness={0.2}
            roughness={0.8}
          />
        </mesh>

        {/* Planet stripes */}
        <mesh>
          <sphereGeometry args={[1.52, 32, 32]} />
          <meshStandardMaterial
            color="#7a6a8a"
            metalness={0.1}
            roughness={0.9}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Rings */}
        <group ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          {/* Inner ring */}
          <mesh>
            <ringGeometry args={[2, 2.3, 64]} />
            <meshStandardMaterial
              color="#6b5a7a"
              side={THREE.DoubleSide}
              transparent
              opacity={0.8}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>
          
          {/* Middle ring */}
          <mesh>
            <ringGeometry args={[2.4, 2.8, 64]} />
            <meshStandardMaterial
              color="#8a7a9a"
              side={THREE.DoubleSide}
              transparent
              opacity={0.6}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>

          {/* Outer ring */}
          <mesh>
            <ringGeometry args={[2.9, 3.2, 64]} />
            <meshStandardMaterial
              color="#5a4a6a"
              side={THREE.DoubleSide}
              transparent
              opacity={0.4}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>
        </group>
      </group>
    </Float>
  )
}

function GasPlanet({ position, scale, color }: { position: [number, number, number], scale: number, color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.05
    }
  })

  // Create atmosphere shader with theme colors
  const atmosphereMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      color: { value: new THREE.Color(PURPLE) },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
        gl_FragColor = vec4(color, 1.0) * intensity;
      }
    `,
    transparent: true,
    side: THREE.BackSide,
  }), [])

  return (
    <Float speed={0.3} rotationIntensity={0.1} floatIntensity={0.2}>
      <group position={position} scale={scale}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial
            color={color}
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>
        
        {/* Atmosphere glow */}
        <mesh scale={1.15}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <primitive object={atmosphereMaterial} attach="material" />
        </mesh>
      </group>
    </Float>
  )
}

function SmallPlanet({ position, scale, color }: { position: [number, number, number], scale: number, color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.1
      meshRef.current.rotation.x = t * 0.05
    }
  })

  return (
    <Float speed={0.4} rotationIntensity={0.15} floatIntensity={0.25}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>
    </Float>
  )
}

function Moon({ position, scale }: { position: [number, number, number], scale: number }) {
  return (
    <Float speed={0.6} rotationIntensity={0.1} floatIntensity={0.4}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#8a8a9a"
          metalness={0.1}
          roughness={0.9}
        />
      </mesh>
    </Float>
  )
}
