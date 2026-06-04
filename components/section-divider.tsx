'use client'

import { motion } from 'framer-motion'

interface SectionDividerProps {
  className?: string
}

const SectionDivider = ({ className = '' }: SectionDividerProps) => {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`h-px bg-gradient-to-r from-transparent via-primary to-transparent ${className}`}
    />
  )
}

export default SectionDivider
