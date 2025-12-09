import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Environment, Stars, PerspectiveCamera, useHelper } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { Portal } from './Portal'
import { FloatingElements } from './FloatingElements'
// @ts-expect-error - JSX model file
import AstronautModel from '../assets/models/Astronaut.jsx'
import { useRef } from 'react'
import { DirectionalLightHelper } from 'three'

// Helper component to visualize directional light
function DirectionalLightWithHelper(props: any) {
  const lightRef = useRef<any>(null)
  // @ts-ignore - useHelper type issue with drei
  useHelper(lightRef, DirectionalLightHelper as any, 5)

  return <directionalLight ref={lightRef} {...props} />
}


export function Scene3D() {
  return (
    <Canvas
      className="absolute inset-0"
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />

      <Suspense fallback={null}>
        {/* Base ambient lighting - slightly increased for better visibility */}
        <ambientLight intensity={0.2} />

        {/* Key directional light from above-right with blue tone */}
        {/* rotate the light to 180deg */}
        <directionalLight
          position={[-4, 0.5, -0.5]}

          intensity={3.5}
          color="#3b82f6" // Blue
          castShadow
        />

        {/* Main blue spotlight from portal direction (left side) */}
        {/* <spotLight
          position={[-5, 2, 4]}
          target-position={[5, -2, 0]}
          angle={0.6}
          penumbra={0.7}
          intensity={25}
          color="#60a5fa" // Light blue
          distance={30}
          castShadow
        /> */}

        {/* Secondary blue spotlight from top-right for rim lighting */}
        {/* <spotLight
          position={[6, 4, 3]}
          target-position={[5, -2, 0]}
          angle={0.5}
          penumbra={0.8}
          intensity={18}
          color="#3b82f6" // Blue
          distance={25}
        /> */}

        {/* Cyan point light from portal - stronger glow */}
        <pointLight
          position={[-4, 0, 2]}
          intensity={20}
          color="#06b6d4" // Cyan
          distance={22}
          decay={2}
        />

        {/* Blue accent light from top */}
        {/* <pointLight
          position={[5, 3, 3]}
          intensity={12}
          color="#3b82f6" // Blue
          distance={18}
          decay={2}
        /> */}

        {/* Violet rim light from behind astronaut */}
        {/* <pointLight
          position={[8, -1, -2]}
          intensity={8}
          color="#7c3aed" // Violet
          distance={15}
        /> */}

        {/* Fill light from below with blue tint */}
        <pointLight
          position={[5, -4, 5]}
          intensity={6}
          color="#60a5fa" // Light blue
        />

        {/* Additional directional light from left for depth */}
        <directionalLight
          position={[-6, 2, 2]}
          intensity={1.8}
          color="#7dd3fc" // Sky blue
        />

        {/* Stars background - increased count */}
        <Stars
          radius={150}
          depth={80}
          count={10000}
          factor={5}
          saturation={0.3}
          fade
          speed={0.8}
        />



        {/* 3D Elements */}
        {/* Portal on the LEFT side */}
        <Portal position={[-4, 0, -2]} />

        {/* Astronaut on the RIGHT side */}
        <AstronautModel position={[5, -2, 0]} scale={4.7} rotation={[0, -89.25, -0.1]} />

        {/* <Planets /> */}
        <FloatingElements />

        {/* Environment for reflections */}
        <Environment preset="night" />

        {/* Post-processing effects for glow */}
        <EffectComposer>
          <Bloom
            intensity={1.2}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            blendFunction={BlendFunction.ADD}
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
