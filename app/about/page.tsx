'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import FloatingButtons from '@/components/floating-buttons'
import SectionDivider from '@/components/section-divider'
import { Users, Heart, Target, Trophy, Globe } from 'lucide-react'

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

export default function About() {
  const companyAddress = process.env.NEXT_PUBLIC_COMPANY_ADDRESS || 'Chhatral GIDC, Gujarat, India'

  return (
    <div className="bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Our <span className="text-primary">Story</span>
            </h1>
            <p className="text-xl text-neutral-300">
              From 1989 to Today: Three Decades of Excellence in Corrugated Packaging
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider className="max-w-7xl mx-auto mb-20 px-4" />

      {/* Company Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-20"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-4xl font-bold">
                Founded with Vision, <span className="text-primary">Built on Trust</span>
              </h2>
              <p className="text-lg text-neutral-300 leading-relaxed">
                In 1989, G. S. Patel founded Amubja Containers with a simple mission: 
                to deliver premium corrugated packaging solutions that businesses could rely on. 
                What started as a small manufacturing unit has grown into a trusted name in the industry.
              </p>
              <p className="text-lg text-neutral-300 leading-relaxed">
                Located in Chhatral GIDC, Gujarat, our state-of-the-art facility produces corrugated boxes 
                in all sizes, GSM options, color tones, and paper grades. We combine traditional craftsmanship 
                with modern technology to create packaging that protects, impresses, and performs.
              </p>
              <p className="text-lg text-neutral-300 leading-relaxed">
                Over 35 years, we've served thousands of satisfied clients across India and beyond, 
                maintaining a reputation for quality, reliability, and innovation.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="relative h-96 rounded-2xl overflow-hidden border border-neutral-700"
            >
              <Image
                src="/mainlook.png"
                alt="Manufacturing Facility"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                quality={90}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Founders Section */}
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
              Meet Our <span className="text-primary">Founders</span>
            </h2>
            <p className="text-neutral-400 text-lg">
              Visionaries who transformed an idea into a thriving business
            </p>
          </motion.div>

          <SectionDivider className="mb-16" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12"
          >
            {[
              {
                name: 'Girish Patel',
                role: 'Co-Founder',
                description: 'Girish Patel\'s expertise in manufacturing operations ensures quality excellence across all production processes.',
              },
              {
                name: 'Govind Patel',
                role: 'Co-Founder',
                description: 'With over three decades of industry experience, Govind Patel brings vision and strategic leadership to Amubja Containers.',
              }
            ].map((founder, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center p-8 rounded-xl border border-neutral-800 hover:border-primary/50 transition-colors"
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                  <Users className="w-12 h-12 text-background" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{founder.name}</h3>
                <p className="text-primary font-semibold mb-4">{founder.role}</p>
                <p className="text-neutral-300">{founder.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'Deliver premium corrugated packaging solutions that exceed customer expectations while maintaining environmental responsibility and operational excellence.',
              },
              {
                icon: Trophy,
                title: 'Our Vision',
                description: 'To be the most trusted and innovative corrugated box manufacturer in India, known for quality, reliability, and customer-centric service.',
              },
              {
                icon: Heart,
                title: 'Our Values',
                description: 'Quality, Integrity, Innovation, Sustainability, and Customer Focus. These principles guide every decision we make.',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-8 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-primary/50 transition-all duration-300 text-center hover:shadow-gold-glow"
                >
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-neutral-300">{item.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-primary">Location</span>
            </h2>
            <p className="text-neutral-400 text-lg">
              Located in the heart of Gujarat's industrial hub
            </p>
          </motion.div>

          <SectionDivider className="mb-12" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 md:p-12 text-center"
          >
            <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Chhatral GIDC, Gujarat</h3>
            <p className="text-neutral-300 mb-6">{companyAddress}</p>
            <p className="text-neutral-400">
              Strategically located in one of India's premier industrial corridors, 
              ensuring efficient distribution and quick delivery to our valued customers across the nation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Extended */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              What Sets Us <span className="text-primary">Apart</span>
            </h2>
          </motion.div>

          <SectionDivider className="mb-16" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              { title: '35+ Years', description: 'Three decades of industry expertise and continuous improvement' },
              { title: '1000+ Clients', description: 'Trusted by businesses of all sizes across multiple sectors' },
              { title: 'Affordable Prices', description: 'Adherence to provide affordable prices on bulk orders' },
              { title: 'Custom Solutions', description: 'All sizes, GSM, colors, grades, and ply options available' },
              { title: 'Fast Turnaround', description: 'Quick production without compromising on quality' },
              { title: 'Sustainable', description: 'Eco-friendly kraft paper and recyclable packaging' },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-6 bg-neutral-900 border border-neutral-800 rounded-lg hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-neutral-300">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </div>
  )
}
