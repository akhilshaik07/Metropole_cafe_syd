"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Phone, MapPin, Clock, Mail } from "lucide-react"
import { type FormEvent, useState } from "react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl font-serif font-bold text-primary mb-4"
            >
              Get in Touch
            </motion.h1>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {/* Phone */}
              <motion.a
                href="tel:+61292671122"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-card p-6 rounded-lg border border-border hover:border-accent text-center hover:bg-accent/5 transition-all"
              >
                <Phone className="mx-auto mb-4 text-accent" size={32} />
                <h3 className="font-serif font-bold text-foreground mb-2">Call Us</h3>
                <p className="text-foreground/80">+61 2 9267 1122</p>
              </motion.a>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border border-border text-center"
              >
                <MapPin className="mx-auto mb-4 text-accent" size={32} />
                <h3 className="font-serif font-bold text-foreground mb-2">Visit Us</h3>
                <p className="text-foreground/80 text-sm">
                  Kiosk 56, Ground Floor
                  <br />
                  Queen Victoria Building
                  <br />
                  455 George St, Sydney NSW 2000
                </p>
              </motion.div>

              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border border-border text-center"
              >
                <Clock className="mx-auto mb-4 text-accent" size={32} />
                <h3 className="font-serif font-bold text-foreground mb-2">Hours</h3>
                <p className="text-foreground/80 text-sm">
                  Open Daily
                  <br />
                  Until 6 PM
                </p>
              </motion.div>

              {/* Email */}
              <motion.a
                href="mailto:info@metropolecafe.com"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-card p-6 rounded-lg border border-border hover:border-accent text-center hover:bg-accent/5 transition-all"
              >
                <Mail className="mx-auto mb-4 text-accent" size={32} />
                <h3 className="font-serif font-bold text-foreground mb-2">Email</h3>
                <p className="text-foreground/80">info@metropolecafe.com</p>
              </motion.a>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto bg-card p-8 rounded-lg border border-border"
            >
              <h2 className="text-3xl font-serif font-bold text-primary mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
                  required
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors resize-none"
                  required
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-secondary transition-colors"
                >
                  Send Message
                </motion.button>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-accent font-semibold"
                  >
                    Thank you for reaching out! We'll be in touch soon.
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
