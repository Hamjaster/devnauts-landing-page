import { useState, useEffect } from 'react'
import { Scene3D } from './components/Scene3D'
import { Navigation } from './components/Navigation'
import { HeroOverlay } from './components/HeroOverlay'
import { LoadingScreen } from './components/LoadingScreen'
import './App.css'
import leftCorner from './assets/corner.png'
import cornerRight from './assets/cornerR.png'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time for 3D assets
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative w-full h-full bg-[#0a0a1a] overflow-hidden">
      {/* Loading Screen */}
      <LoadingScreen isLoading={isLoading} />

    
    
      <img src={cornerRight} className='absolute bottom-0  right-0 w-32 ' alt="Corner Image 1" />
        <img src={leftCorner} className='absolute bottom-0 left-0' alt="Corner Image 1" />
      
      
      {/* 3D Scene */}
      <Scene3D />
      
      {/* UI Overlay */}
      <Navigation />
      {/* <HeroOverlay />  */}
      
      {/* Gradient overlays for depth */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Top gradient */}
        {/* <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0a0a1a] to-transparent" /> */}
        
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a1a] to-transparent" />
        
        {/* Side vignette */}
        {/* <div className="absolute inset-0 bg-radial-gradient opacity-50"
             style={{ 
               background: 'radial-gradient(ellipse at center, transparent 0%, #0a0a1a 70%)' 
             }} 
        /> */}
      </div>
    </div>
  )
}

export default App
