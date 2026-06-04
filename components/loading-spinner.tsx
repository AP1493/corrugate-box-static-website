'use client'

import { motion } from 'framer-motion'

const LoadingSpinner = () => {
  const boxVariants = {
    rotate: {
      rotate: 360,
      transition: {
        duration: 2,
        repeat: Infinity,
      },
    },
  }

  const pulseVariants = {
    pulse: {
      scale: [1, 1.1, 1],
      opacity: [1, 0.8, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="relative w-32 h-32">
        {/* Outer rotating box */}
        <motion.div
          variants={boxVariants}
          animate="rotate"
          className="absolute inset-0 border-4 border-transparent border-t-primary border-r-primary rounded-2xl"
        />

        {/* Inner pulsing box */}
        <motion.div
          variants={pulseVariants}
          animate="pulse"
          className="absolute inset-4 border-2 border-primary rounded-lg"
        />

        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-primary text-2xl font-bold mb-2">AC</div>
            <p className="text-foreground text-xs text-center">Loading...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingSpinner
