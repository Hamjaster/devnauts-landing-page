import { motion, AnimatePresence } from 'framer-motion'

// Theme colors
const PURPLE = '#885ede'
const CYAN = '#46efef'

interface LoadingScreenProps {
  isLoading: boolean
}

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#0a0a1a] flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="text-center">
            {/* Animated Logo */}
            <motion.div
              className="relative w-24 h-24 mx-auto mb-8"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              {/* Outer ring */}
              <div 
                className="absolute inset-0 rounded-full border-2"
                style={{ borderColor: `${PURPLE}50` }}
              />
              
              {/* Animated gradient ring */}
              <motion.div
                className="absolute inset-2 rounded-full"
                style={{
                  background: `conic-gradient(from 0deg, ${CYAN}, ${PURPLE}, ${CYAN})`,
                  maskImage: 'radial-gradient(transparent 60%, black 61%)',
                  WebkitMaskImage: 'radial-gradient(transparent 60%, black 61%)',
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <svg viewBox="0 0 24 24" className="w-10 h-10" style={{ color: CYAN }}>
                    <path 
                      fill="currentColor" 
                      d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5L17.5 8 12 11.5 6.5 8 12 4.5z"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.div>

            {/* Brand name */}
            <motion.h2
              className="text-2xl font-bold tracking-wider mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-white">Dev</span>
              <span 
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: `linear-gradient(135deg, ${CYAN}, ${PURPLE})` }}
              >
                Nauts
              </span>
            </motion.h2>

            {/* Loading text */}
            <motion.p
              className="text-gray-400 text-sm tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-body)' }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Initializing...
            </motion.p>

            {/* Loading bar */}
            <div className="w-48 h-1 bg-gray-800 rounded-full mt-6 mx-auto overflow-hidden">
              <motion.div
                className="h-full"
                style={{ background: `linear-gradient(90deg, ${CYAN}, ${PURPLE})` }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
