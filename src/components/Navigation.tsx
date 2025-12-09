import { useState } from 'react'
import { motion } from 'framer-motion'

// Theme colors
const PURPLE = '#885ede'
const CYAN = '#46efef'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#work' },
  { name: 'Drew', href: '#drew', hasDropdown: true },
  { name: 'Careers', href: '#careers' },
  { name: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isHovered, setIsHovered] = useState<string | null>(null)

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 w-full"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        background: 'rgba(10, 10, 26, 0.7)',
        borderBottom: `1px solid rgba(136, 94, 222, 0.2)`,
      }}
    >
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20 py-5">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.a 
            href="/" 
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative w-12 h-12">
             
              {/* <div 
                className="absolute inset-0 rounded-full animate-spin-slow" 
                style={{ 
                  background: `linear-gradient(135deg, ${CYAN}, ${PURPLE})`,
                  animationDuration: '8s' 
                }} 
              />
              <div className="absolute inset-[2px] rounded-full bg-[#0a0a1a] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6" style={{ color: CYAN }}>
                  <path 
                    fill="currentColor" 
                    d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5L17.5 8 12 11.5 6.5 8 12 4.5zM5.5 9l6 3.5v7L5.5 16V9zm13 0v7l-6 3.5v-7l6-3.5z"
                  />
                </svg>
              </div> */}
            </div>
            <span className="text-2xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-white">Dev</span>
              <span 
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: `linear-gradient(135deg, ${CYAN}, ${PURPLE})` }}
              >
                Nauts
              </span>
            </span>
          </motion.a>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="relative text-gray-300 hover:text-white transition-colors flex items-center gap-1.5 px-2 py-1"
                onHoverStart={() => setIsHovered(link.name)}
                onHoverEnd={() => setIsHovered(null)}
                style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 500 }}
              >
                {link.name}
                {link.hasDropdown && (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
                
                {/* Hover underline effect */}
                <motion.div
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full"
                  style={{ background: `linear-gradient(90deg, ${CYAN}, ${PURPLE})` }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered === link.name ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            className="relative group px-8 py-3 rounded-full overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            style={{
              fontFamily: 'var(--font-body)',
            }}
          >
            {/* Gradient border */}
            <div 
              className="absolute inset-0 rounded-full opacity-100"
              style={{ background: `linear-gradient(135deg, ${CYAN}, ${PURPLE})` }}
            />
            <div className="absolute inset-[1.5px] bg-[#0a0a1a] rounded-full group-hover:bg-transparent transition-all duration-300" />
            
            {/* Button content */}
            <span className="relative flex items-center gap-2.5 text-sm font-semibold text-white">
              <svg className="w-4 h-4 group-hover:text-white transition-colors" style={{ color: CYAN }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Launch Project
            </span>
          </motion.button>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
