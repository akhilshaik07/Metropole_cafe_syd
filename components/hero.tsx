"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-cafe-gradient">
      {/* Ambient gradients */}
      <div className="absolute inset-0 bg-cafe-amber opacity-70 mix-blend-multiply" />

      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/premium-caf--interior-elegant-wood.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-primary drop-shadow-lg mb-6 text-balance">
            Metropole Café
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-foreground/80 mb-8 text-balance"
        >
          Experience exceptional coffee and heritage cuisine inside the historic Queen Victoria Building
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href="#featured"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-3 bg-primary text-primary-foreground rounded-full font-semibold shadow-lg shadow-primary/30 border border-primary/60 hover:bg-secondary transition-colors"
          >
            Explore Menu
          </motion.a>
          <motion.a
            href="tel:+61292671122"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-3 border border-primary/50 bg-card/70 text-primary rounded-full font-semibold shadow-lg shadow-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors backdrop-blur"
          >
            +61 2 9267 1122
          </motion.a>
        </motion.div>

        {/* Info Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 text-sm text-foreground/60 mb-12"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-accent rounded-full" />
            Open until 6 PM Daily
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-accent rounded-full" />
            4.3★ (1,027 reviews)
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-accent rounded-full" />
            Kiosk 56, QVB Sydney
          </span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-primary" size={32} />
      </motion.div>
    </section>
  )
}
