'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'

const FloatingButtons = () => {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+91XXXXXXXXXX'
  const [hoveredButton, setHoveredButton] = useState<string | null>(null)

  const phoneWithoutPlus = phoneNumber.replace(/\D/g, '')
  const whatsappLink = `https://wa.me/${phoneWithoutPlus}?text=Hello%20Amubja%20Containers%2C%20I%20would%20like%20to%20inquire%20about%20your%20corrugated%20boxes%20and%20packaging%20material.`

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed bottom-8 right-8 flex flex-col gap-4 z-40"
    >
      {/* Call Button */}
      <motion.div variants={itemVariants} className="relative group">
        <a
          href={`tel:${phoneNumber}`}
          aria-label="Call Amubja Containers"
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-full shadow-gold-glow hover:shadow-gold-glow-lg transition-all duration-300 hover:scale-110"
          onMouseEnter={() => setHoveredButton('call')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          <Phone className="w-6 h-6 text-background" />
        </a>
        {hoveredButton === 'call' && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-16 top-1/2 -translate-y-1/2 bg-primary text-background px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
          >
            Call Us
          </motion.div>
        )}
      </motion.div>

      {/* WhatsApp Button */}
      <motion.div variants={itemVariants} className="relative group">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Amubja Containers on WhatsApp"
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          onMouseEnter={() => setHoveredButton("whatsapp")}
          onMouseLeave={() => setHoveredButton(null)}
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </a>
        {hoveredButton === 'whatsapp' && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-16 top-1/2 -translate-y-1/2 bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
          >
            WhatsApp
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default FloatingButtons
