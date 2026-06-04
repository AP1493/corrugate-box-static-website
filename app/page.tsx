'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import FloatingButtons from '@/components/floating-buttons'
import SectionDivider from '@/components/section-divider'
import { CheckCircle, Zap, Shield, Leaf, Package, Award } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
}

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-block"
                >
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 text-primary text-sm font-semibold rounded-full">
                    Est. 1989 • Premium Quality
                  </span>
                </motion.div>

                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-balance">
                  Premium Corrugated
                  <span className="block text-primary">Boxes Since 1989</span>
                </h1>

                <p className="text-lg text-neutral-300 text-balance leading-relaxed">
                  Amubja Containers delivers premium corrugated packaging solutions for businesses of all sizes. 
                  Founded by G. S. Patel, we combine tradition with innovation to create 
                  packaging that protects, impresses, and performs.
                </p>
              </div>

              {/* Stats */}
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-3 gap-6"
              >
                {[
                  { value: '35+', label: 'Years of Experience' },
                  { value: '1000+', label: 'Happy Clients' },
                  { value: '100%', label: 'Satisfaction Rate' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="p-4 bg-neutral-800/50 border border-neutral-700 rounded-lg text-center hover:border-primary/50 transition-colors"
                  >
                    <p className="text-2xl font-bold text-primary">{stat.value}</p>
                    <p className="text-xs text-neutral-400 mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/products"
                  className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg font-semibold hover:shadow-gold-glow transition-all duration-300 hover:scale-105 text-background"
                >
                  Explore Products
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Featured Image */}
            <motion.div
              variants={itemVariants}
              className="relative h-96 lg:h-full min-h-[500px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative h-full rounded-2xl overflow-hidden border border-neutral-700 shadow-2xl"
              >
                <Image
                  src="/products/standard-boxes-1.png"
                  alt="Premium Corrugated Box"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  quality={90}
                  priority
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Why Choose <span className="text-primary">Amubja Containers</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Three decades of expertise delivering excellence
            </p>
          </motion.div>

          <SectionDivider className="mb-16" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Zap,
                title: 'Fast Production',
                description: 'Quick turnaround times without compromising quality. Custom orders ready when you need them.',
              },
              {
                icon: Shield,
                title: 'Premium Quality',
                description: 'Certified manufacturing with rigorous quality control. Industry-leading durability and protection.',
              },
              {
                icon: Leaf,
                title: 'Eco-Friendly',
                description: 'Sustainable kraft paper solutions. Biodegradable, recyclable, and environmentally responsible.',
              },
              {
                icon: Package,
                title: 'Custom Designs',
                description: 'All sizes, GSM, colors, and paper grades. Tailored packaging solutions for your brand.',
              },
              {
                icon: Award,
                title: 'Industry Expert',
                description: '35+ years of expertise. Trusted by businesses across India and beyond.',
              },
              {
                icon: CheckCircle,
                title: 'Competitive Pricing',
                description: 'Best value for premium quality. Volume discounts and flexible payment options available.',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group p-8 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-gold-glow"
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-neutral-400">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Our <span className="text-primary">Product Range</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Explore our diverse collection of premium corrugated boxes
            </p>
          </motion.div>

          <SectionDivider className="mb-16" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { src: '/products/standard-boxes-1.png', title: 'Standard Boxes' },
              { src: '/products/white-boxes-large-1.png', title: 'White Boxes' },
              { src: '/products/white-boxes-printed-1.png', title: 'Printed White Boxes' },
              { src: '/products/small-boxes-1.png', title: 'Small Boxes' },
            ].map((product, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-xl border border-neutral-800 hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative h-64 bg-neutral-900">
                  <Image
                    src={product.src}
                    alt={product.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-semibold">{product.title}</h3>
                  <p className="text-sm text-neutral-400 mt-1">Premium quality packaging</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/products"
              className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-background transition-all duration-300"
            >
              View All Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative p-12 md:p-16 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 border border-primary/20 rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center space-y-6">
              <h2 className="text-4xl font-bold">Ready to Upgrade Your Packaging?</h2>
              <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
                Get premium corrugated boxes customized to your exact specifications. 
                Contact us today for a quote.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg font-semibold hover:shadow-gold-glow transition-all duration-300 hover:scale-105 text-background"
                >
                  Get a Quote
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
                >
                  Learn About Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </div>
  )
}
