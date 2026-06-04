'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import FloatingButtons from '@/components/floating-buttons'
import SectionDivider from '@/components/section-divider'
import { useState } from 'react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const allProducts = [
  {
    id: 'standard-1',
    category: 'Standard Boxes',
    image: '/products/standard-boxes-1.png',
    description: 'Premium open corrugated boxes for versatile packaging',
    features: ['Multiple sizes', 'All GSM options', 'Fast delivery'],
  },
  {
    id: 'standard-2',
    category: 'Standard Boxes',
    image: '/products/standard-boxes-2.png',
    description: 'Stacked corrugated boxes with flaps',
    features: ['Bulk ready', 'Quality certified', 'Custom printing available'],
  },

  {
    id: 'white-large-1',
    category: 'White Boxes',
    image: '/products/white-boxes-large-1.png',
    description: 'Large white corrugated boxes - fully open',
    features: ['Premium white finish', 'Extended flaps', 'High quality kraft'],
  },
  {
    id: 'white-printed-1',
    category: 'White Boxes',
    image: '/products/white-boxes-printed-1.png',
    description: 'White boxes with full color printing',
    features: ['Custom branding', 'Premium print quality', 'Luxury packaging'],
  },
  {
    id: 'white-multi-1',
    category: 'White Boxes',
    image: '/products/white-boxes-multi-1.png',
    description: 'Collection of white boxes - open and closed',
    features: ['Various configurations', 'Professional display', 'Mixed stack'],
  },
  {
    id: 'small-1',
    category: 'Small Boxes',
    image: '/products/small-boxes-1.png',
    description: 'Premium small delicate corrugated boxes',
    features: ['Compact size', 'Quality construction', 'Perfect for small items'],
  },
  {
    id: 'small-2',
    category: 'Small Boxes',
    image: '/products/small-boxes-2.png',
    description: 'Colorful printed small boxes collection',
    features: ['Variety of sizes', 'Decorative printing', 'Bulk options'],
  },
]

const categories = ['All Products', 'Standard Boxes', 'White Boxes', 'Small Boxes']

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All Products')

  const filteredProducts =
    selectedCategory === 'All Products'
      ? allProducts
      : allProducts.filter((product) => product.category === selectedCategory)

  return (
    <div className="bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Our <span className="text-primary">Products</span>
            </h1>
            <p className="text-xl text-neutral-300">
              Premium corrugated boxes for every packaging need. Custom solutions available.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider className="max-w-7xl mx-auto mb-20 px-4" />

      {/* Category Filter */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-background shadow-gold-glow'
                    : 'bg-neutral-800 text-neutral-300 border border-neutral-700 hover:border-primary/50'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className="group bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-gold-glow"
              >
                {/* Image Container */}
                <div className="relative h-64 bg-neutral-800 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.description}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm font-semibold text-primary">{product.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{product.description}</h3>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-neutral-300">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    href={`mailto:${process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'govindambuja@gmail.com'}?subject=Product Inquiry: ${product.description}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-block w-full text-center px-4 py-2 bg-primary text-background font-semibold rounded-lg hover:shadow-gold-glow transition-all duration-300"
                  >
                    Get Quote
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider className="max-w-7xl mx-auto mb-20 px-4" />

      {/* Product Specifications Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Customization <span className="text-primary">Options</span>
            </h2>
            <p className="text-neutral-300 max-w-2xl mx-auto">
              All our boxes can be customized with your specific requirements
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: 'Sizes', desc: 'Custom dimensions to fit your products' },
              { title: 'GSM & Ply', desc: 'Multiple paper weights and thicknesses' },
              { title: 'Colors', desc: 'Various kraft, white, and colored options' },
              { title: 'Printing', desc: '1-4 color printing with custom designs' },
              { title: 'Finishes', desc: 'Foil, matte, gloss, and specialty finishes' },
              { title: 'Die-Cutting', desc: 'Custom shapes and cutting options' },
              { title: 'Bulk Orders', desc: 'Competitive pricing for large quantities' },
              { title: 'Quick Turnaround', desc: 'Express delivery available' },
            ].map((spec, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 bg-neutral-900 border border-neutral-800 rounded-lg hover:border-primary/50 transition-colors"
              >
                <h3 className="text-lg font-bold text-primary mb-2">{spec.title}</h3>
                <p className="text-sm text-neutral-400">{spec.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider className="max-w-7xl mx-auto my-20 px-4" />

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-bold">
              Ready to Order? <span className="text-primary">Contact Us Today</span>
            </h2>
            <p className="text-xl text-neutral-300">
              Get personalized quotes and discuss your specific packaging requirements with our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919825577720'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary text-background font-semibold rounded-lg hover:shadow-gold-glow transition-all duration-300"
              >
                Call Now
              </motion.a>
              <motion.a
                href={`https://wa.me/${(process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919825577720').replace(/\D/g, '')}?text=Hello%20Amubja%20Containers%2C%20I%20would%20like%20to%20inquire%20about%20your%20corrugated%20boxes%20and%20packaging%20material.`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
              >
                WhatsApp Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <FloatingButtons />
      <Footer />
    </div>
  )
}
