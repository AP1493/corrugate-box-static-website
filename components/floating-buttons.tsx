'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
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
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          onMouseEnter={() => setHoveredButton('whatsapp')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          <svg className="w-6 h-6 text-white fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.11.544 4.104 1.504 5.831L0 24l6.314-1.504A12 12 0 1112 0zm0 21.818c-2.038 0-3.968-.476-5.664-1.312l-.407-.203-4.216 1.006 1.006-4.216-.203-.407A9.818 9.818 0 1112 21.818zm5.14-7.345c-.281-.141-1.666-.823-1.925-.916-.259-.092-.448-.141-.636.141-.188.281-.729.916-.893 1.105-.164.188-.328.211-.609.07-.281-.141-1.186-.437-2.258-1.394-.835-.745-1.398-1.665-1.562-1.946-.164-.281-.017-.433.123-.572.126-.126.281-.328.421-.492.141-.164.188-.281.281-.469.092-.188.046-.352-.023-.492-.07-.141-.636-1.534-.871-2.099-.228-.537-.459-.464-.636-.472-.164-.008-.352-.008-.541-.008-.188 0-.492.07-.75.352-.259.281-.988.965-.988 2.351 0 1.387.988 2.729 1.129 2.918.141.188 1.998 3.055 4.853 4.282 1.946.844 2.716.542 3.209.406.493-.135 1.598-.652 1.823-1.282.226-.629.226-1.17.158-1.282-.069-.111-.257-.177-.538-.318z"/>
          </svg>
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
