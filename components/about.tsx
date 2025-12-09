"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

export default function About() {
  const features = [
    "Award-winning espresso blends",
    "Locally sourced ingredients",
    "Historic QVB location",
    "Friendly, knowledgeable staff",
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-lg overflow-hidden"
          >
            <img
              src="/elegant-caf--interior-wood-warm-lighting.jpg"
              alt="Metropole Café interior"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif font-bold text-primary mb-6">About Metropole Café</h2>
            <p className="text-lg text-foreground/80 mb-6 text-justify">
              Nestled in the heart of the historic Queen Victoria Building, Metropole Café represents the pinnacle of
              Sydney's coffee culture. Since opening our doors, we've been dedicated to serving exceptional espresso,
              carefully curated teas, and thoughtfully prepared breakfast and lunch options.
            </p>
            <p className="text-lg text-foreground/80 mb-8 text-justify">
              Our philosophy is simple: use premium ingredients, perfect technique, and genuine hospitality to create
              memorable moments for every guest. Whether you're a regular or visiting for the first time, you'll find a
              warm welcome and exceptional quality.
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={20} className="text-accent flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="/about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-secondary transition-colors"
            >
              Learn More
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
