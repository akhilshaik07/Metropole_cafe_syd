"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const featuredItems = [
  {
    name: "Signature Cappuccino",
    description: "Our signature blend pulled to perfection with silky microfoam",
    price: "$5.50",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=800&h=600&fit=crop&q=90",
    rating: 5,
  },
  {
    name: "Almond Croissant",
    description: "Buttery, flaky croissant with roasted almond cream",
    price: "$6.95",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561073?w=800&h=600&fit=crop&q=90",
    rating: 5,
  },
  {
    name: "Victoria's French Toast",
    description: "Brioche with berry compote and maple syrup",
    price: "$15.90",
    image: "https://images.unsplash.com/photo-1496521821757-a1efb6729352?w=800&h=600&fit=crop&q=90",
    rating: 5,
  },
  {
    name: "Cold Brew",
    description: "Smooth, chilled cold brew with natural sweetness",
    price: "$6.45",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop&q=90",
    rating: 5,
  },
]

export default function FeaturedItems() {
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

  return (
    <section id="featured" className="py-20 bg-card/60 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Featured Favorites</h2>
          <p className="text-lg text-foreground/70 text-balance">
            Discover our most loved items, crafted with care and premium ingredients
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featuredItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group glass-panel rounded-lg overflow-hidden hover:border-accent transition-colors"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <motion.img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop&q=90"
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif font-bold text-lg text-foreground mb-2">{item.name}</h3>
                <p className="text-sm text-foreground/70 mb-4">{item.description}</p>

                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <Star size={16} className="fill-accent text-accent" />
                    </motion.div>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xl font-serif font-bold text-primary">{item.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-full hover:bg-secondary transition-colors"
                  >
                    Order
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
