import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float, Html } from '@react-three/drei'

// Theme colors
const PURPLE = '#885ede'
const CYAN = '#46efef'
const PURPLE_LIGHT = '#a17ef5'

interface PortalProps {
  position?: [number, number, number]
}

export function Portal({ position = [0, 0, -2] }: PortalProps) {
  const ringRef1 = useRef<THREE.Mesh>(null)
  const ringRef2 = useRef<THREE.Mesh>(null)
  const ringRef3 = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  // Animate rings
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (ringRef1.current) {
      ringRef1.current.rotation.z = t * 0.3
      ringRef1.current.rotation.x = Math.sin(t * 0.2) * 0.1
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -t * 0.2
      ringRef2.current.rotation.y = Math.cos(t * 0.15) * 0.1
    }
    if (ringRef3.current) {
      ringRef3.current.rotation.z = t * 0.15
      ringRef3.current.rotation.x = Math.sin(t * 0.1) * 0.15
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.05
      glowRef.current.scale.setScalar(scale)
    }
  })

  // Custom shader for the portal glow with new theme colors
  const portalMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color(CYAN) },
        color2: { value: new THREE.Color(PURPLE) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        varying vec2 vUv;
        
        void main() {
          vec2 center = vUv - 0.5;
          float dist = length(center);
          float ring = smoothstep(0.3, 0.35, dist) * smoothstep(0.5, 0.45, dist);
          vec3 color = mix(color1, color2, sin(dist * 10.0 + time) * 0.5 + 0.5);
          float alpha = ring * 0.9;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    })
  }, [])

  // Update shader time
  useFrame((state) => {
    portalMaterial.uniforms.time.value = state.clock.getElapsedTime()
  })

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <group position={position}>
        {/* Strong point light emanating from portal center - illuminates astronaut */}
        <pointLight 
          color={PURPLE} 
          intensity={25} 
          distance={30} 
          decay={2}
          position={[0, 0, 1]}
        />
        <pointLight 
          color={CYAN} 
          intensity={15} 
          distance={25} 
          decay={2}
          position={[0, 0, 2]}
        />
        
        {/* Outer ring - Cyan */}
        <mesh ref={ringRef1}>
          <torusGeometry args={[3, 0.1, 16, 100]} />
          <meshStandardMaterial
            color={CYAN}
            emissive={CYAN}
            emissiveIntensity={3}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Middle ring - Purple */}
        <mesh ref={ringRef2}>
          <torusGeometry args={[2.6, 0.12, 16, 100]} />
          <meshStandardMaterial
            color={PURPLE}
            emissive={PURPLE}
            emissiveIntensity={3}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Inner ring - Light Purple */}
        <mesh ref={ringRef3}>
          <torusGeometry args={[2.2, 0.08, 16, 100]} />
          <meshStandardMaterial
            color={PURPLE_LIGHT}
            emissive={PURPLE_LIGHT}
            emissiveIntensity={2.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Portal center glow */}
        <mesh ref={glowRef}>
          <circleGeometry args={[2.5, 64]} />
          <primitive object={portalMaterial} attach="material" />
        </mesh>

        {/* ===== HTML TEXT INSIDE PORTAL ===== */}
        <Html
  center
  position={[0, 0, 0.5]}
  transform
  occlude={false}
  style={{
    pointerEvents: 'none',
  }}
>
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '20px 40px',
      borderRadius: '12px',
      backdropFilter: 'blur(4px)',
    }}
  >
   
    <h1
      style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: '32px',
        fontWeight: 700,
        color: '#ffffff',
        margin: 0,
        letterSpacing: '6px',
        textShadow: `
        0 0 14px rgba(0,0,0,0.85),
        0 0 28px rgba(0,0,0,0.75),
        0 3px 14px rgba(0,0,0,0.8)
      `,
      
      }}
    >
      LAUNCH YOUR
    </h1>

  
    <h1
      style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: '42px',
        fontWeight: 800,
        margin: 0,
        marginTop: '4px',
        letterSpacing: '4px',
        background: `linear-gradient(135deg, ${CYAN}, ${PURPLE})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        filter: `
        drop-shadow(0 0 18px rgba(0,0,0,0.85))
        drop-shadow(0 0 32px rgba(0,0,0,0.7))
        drop-shadow(0 3px 14px rgba(0,0,0,0.8))
      `,
      
      }}
    >
      PROJECT
    </h1>
  </div>
</Html>


        {/* Additional glow rings */}
        {[3.2, 3.4, 3.6, 3.8].map((radius, i) => (
          <mesh key={i} rotation={[0, 0, i * 0.5]}>
            <torusGeometry args={[radius, 0.025, 8, 100]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? CYAN : PURPLE}
              emissive={i % 2 === 0 ? CYAN : PURPLE}
              emissiveIntensity={1.5 - i * 0.2}
              transparent
              opacity={0.6 - i * 0.1}
            />
          </mesh>
        ))}

        {/* Particle ring effect */}
        <PortalParticles />
        
        {/* Extra glow sphere for illumination */}
        <mesh>
          <sphereGeometry args={[2, 32, 32]} />
          <meshBasicMaterial
            color={PURPLE}
            transparent
            opacity={0.1}
          />
        </mesh>
      </group>
    </Float>
  )
}

function PortalParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  
  const particleCount = 400
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    const col = new Float32Array(particleCount * 3)
    const purpleColor = new THREE.Color(PURPLE)
    const cyanColor = new THREE.Color(CYAN)
    
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2
      const radius = 2.8 + Math.random() * 0.8
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = Math.sin(angle) * radius
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8
      
      // Alternate between purple and cyan
      const color = Math.random() > 0.5 ? purpleColor : cyanColor
      col[i * 3] = color.r
      col[i * 3 + 1] = color.g
      col[i * 3 + 2] = color.b
    }
    return [pos, col]
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.z = state.clock.getElapsedTime() * 0.25
    }
  })

  return (
    <points  ref={particlesRef}>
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
        size={0.06}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  )
}
