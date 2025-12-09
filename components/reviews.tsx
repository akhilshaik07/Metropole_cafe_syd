"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "Sarah Mitchell",
    rating: 5,
    comment: "Best matcha we've had anywhere — perfect every time. The baristas really know their craft.",
    initial: "SM",
  },
  {
    name: "James Chen",
    rating: 5,
    comment: "Fresh, flavourful breakfast with great pricing. Perfect spot for a leisurely morning.",
    initial: "JC",
  },
  {
    name: "Emma Rodriguez",
    rating: 5,
    comment: "Fast service, friendly staff, and great ordering experience. Highly recommend!",
    initial: "ER",
  },
  {
    name: "Michael Thompson",
    rating: 5,
    comment: "The ambiance is wonderful, coffee is superb, and they're very accommodating to laptop workers.",
    initial: "MT",
  },
]

export default function Reviews() {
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
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Guest Reviews</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
              >
                <Star size={24} className="fill-accent text-accent" />
              </motion.div>
            ))}
          </div>
          <p className="text-lg text-foreground/70">4.3 stars from 1,027 reviews</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="glass-panel p-6 rounded-lg hover:border-accent transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold">
                  {review.initial}
                </div>
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-foreground mb-1">{review.name}</h3>
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        viewport={{ once: true }}
                      >
                        <Star size={16} className="fill-accent text-accent" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-foreground/80 text-sm">"{review.comment}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
