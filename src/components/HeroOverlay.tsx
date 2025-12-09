import { motion } from 'framer-motion'

// Theme colors
const PURPLE = '#885ede'
const CYAN = '#46efef'

export function HeroOverlay() {
  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      {/* Bottom CTA button - centered */}
      <motion.div 
        className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <motion.button
          className="group relative px-8 py-4 rounded-lg overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Animated gradient background */}
          <div 
            className="absolute inset-0 opacity-90"
            style={{ background: `linear-gradient(135deg, ${PURPLE}, ${CYAN})` }}
          />
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: `linear-gradient(135deg, ${CYAN}, ${PURPLE})` }}
          />
          
          {/* Glow effect */}
          <div 
            className="absolute -inset-1 rounded-lg blur opacity-40 group-hover:opacity-70 transition-opacity"
            style={{ background: `linear-gradient(135deg, ${PURPLE}, ${CYAN})` }}
          />
          
          {/* Button content */}
          <span className="relative flex items-center gap-3 text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-body)' }}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Launch Project
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </motion.button>
      </motion.div>

      {/* Strategy & Concept Label - Top Left */}
      <motion.div 
        className="absolute top-32 left-8 md:left-16"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-px"
            style={{ background: `linear-gradient(to right, transparent, ${CYAN})` }}
          />
          <span 
            className="text-sm md:text-base tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-display)', color: CYAN }}
          >
            Strategy & Concept
          </span>
        </div>
      </motion.div>

      {/* Design & Development Label - Bottom Left */}
      <motion.div 
        className="absolute bottom-40 left-8 md:left-16"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-px"
            style={{ background: `linear-gradient(to right, transparent, ${PURPLE})` }}
          />
          <span 
            className="text-sm md:text-base tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-display)', color: PURPLE }}
          >
            Design & Development
          </span>
        </div>
      </motion.div>

      {/* Floating UI elements - decorative lines */}
      <FloatingLines />
    </div>
  )
}

function FloatingLines() {
  return (
    <>
      {/* Top right decorative lines pointing to code panel */}
      <motion.div 
        className="absolute top-40 right-16 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <svg width="120" height="80" style={{ color: `${PURPLE}50` }}>
          <line x1="0" y1="40" x2="80" y2="40" stroke="currentColor" strokeWidth="1" />
          <line x1="80" y1="40" x2="100" y2="20" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="20" r="3" fill="currentColor" />
          <line x1="80" y1="40" x2="100" y2="60" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="60" r="3" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Bottom decorative arrow */}
      <motion.div 
        className="absolute bottom-60 left-1/4 hidden lg:block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <svg width="60" height="40" style={{ color: `${CYAN}80` }}>
          <polygon points="30,0 60,40 0,40" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Side decorative dots */}
      <motion.div 
        className="absolute top-1/2 left-4 -translate-y-1/2 hidden md:flex flex-col gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="w-2 h-2 rounded-full"
            style={{ 
              backgroundColor: i === 2 ? PURPLE : '#4b5563'
            }}
          />
        ))}
      </motion.div>
    </>
  )
}
