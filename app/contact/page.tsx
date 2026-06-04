'use client'

import { motion } from 'framer-motion'
import Header from '@/components/header'
import Footer from '@/components/footer'
import FloatingButtons from '@/components/floating-buttons'
import SectionDivider from '@/components/section-divider'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { useState, FormEvent } from 'react'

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

export default function Contact() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919825577720'
  const companyAddress = process.env.NEXT_PUBLIC_COMPANY_ADDRESS || '614 GIDC Phase-2, Opp. GEB Office, Chhatral-382729'
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'govindambuja@gmail.com'
  const mapsUrl = process.env.NEXT_PUBLIC_MAPS_URL || 'https://maps.app.goo.gl/DPeUmZvmVAsQvttM8'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setError(null)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      console.error('[v0] Form submission error:', err)
    } finally {
      setIsLoading(false)
    }
  }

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
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-neutral-300">
              Have questions? We&apos;d love to hear from you. Contact us for a quote or consultation.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider className="max-w-7xl mx-auto mb-20 px-4" />

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid lg:grid-cols-3 gap-8 mb-16"
          >
            {/* Contact Info Cards */}
            {[
              {
                icon: Phone,
                title: 'Phone',
                content: phoneNumber,
                link: `tel:${phoneNumber}`,
              },
              {
                icon: Mail,
                title: 'Email',
                content: email,
                link: `mailto:${email}`,
              },
              {
                icon: MapPin,
                title: 'Address',
                content: companyAddress,
                link: mapsUrl,
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={index}
                  href={item.link}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-xl border border-neutral-800 bg-neutral-900 transition-all duration-300 hover:border-primary/50 hover:shadow-gold-glow cursor-pointer"
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                      <p className="text-neutral-400">{item.content}</p>
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          {/* Business Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-8 rounded-xl border border-neutral-800 bg-neutral-900 max-w-md"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-3">Business Hours</h3>
                <ul className="space-y-2 text-sm text-neutral-400">
                  <li>Monday: Closed</li>
                  <li>Tuesday - Sunday: 9:00 AM - 5:00 PM</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SectionDivider className="max-w-7xl mx-auto mb-20 px-4" />

      {/* Contact Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Send us a <span className="text-primary">Message</span>
            </h2>
            <p className="text-neutral-300">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-neutral-900 p-8 rounded-xl border border-neutral-800"
          >
            {/* Name and Email */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:border-primary focus:outline-none transition-colors text-foreground placeholder-neutral-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:border-primary focus:outline-none transition-colors text-foreground placeholder-neutral-500"
                />
              </div>
            </div>

            {/* Phone and Subject */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:border-primary focus:outline-none transition-colors text-foreground placeholder-neutral-500"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Inquiry about corrugated boxes"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:border-primary focus:outline-none transition-colors text-foreground placeholder-neutral-500"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Tell us about your packaging needs..."
                rows={6}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:border-primary focus:outline-none transition-colors text-foreground placeholder-neutral-500 resize-none"
              />
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-center"
              >
                {error}
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading || submitted}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg font-semibold hover:shadow-gold-glow transition-all duration-300 text-background flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
              {isLoading ? 'Sending...' : submitted ? 'Message Sent!' : 'Send Message'}
            </motion.button>

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-emerald-500/20 border border-emerald-500/50 rounded-lg text-emerald-300 text-center"
              >
                Thank you for your message! We&apos;ll contact you as soon as possible. Check your email for our response.
              </motion.div>
            )}
          </motion.form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
          </motion.div>

          <SectionDivider className="mb-16" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                q: 'What is the minimum order quantity?',
                a: 'We accommodate orders of all sizes. Contact us with your specific requirements and we&apos;ll provide a custom quote.',
              },
              {
                q: 'What delivery timeframe can you offer?',
                a: 'Standard orders are typically delivered within 7-10 business days. Urgent orders can be accommodated with rush charges.',
              },
              {
                q: 'Do you offer custom printing?',
                a: 'Yes! We provide custom printing, foil finishes, and die-cutting options. Share your design and we&apos;ll provide recommendations.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept bank transfers, cheques, and online payments. Flexible payment terms available for bulk orders.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-6 bg-neutral-900 border border-neutral-800 rounded-lg hover:border-primary/50 transition-colors"
              >
                <h3 className="text-lg font-bold text-primary mb-2">{faq.q}</h3>
                <p className="text-neutral-300">{faq.a}</p>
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
