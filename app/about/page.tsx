"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Award, Users, Leaf } from "lucide-react"

export default function AboutPage() {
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
              About Us
            </motion.h1>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-lg text-foreground/80 mb-6">
                Metropole Café is more than just a coffee shop—it's a sanctuary of refined taste and genuine hospitality
                in the heart of historic Sydney. Located in Kiosk 56 of the iconic Queen Victoria Building, we've become
                a beloved destination for locals, office workers, and visitors seeking an exceptional café experience.
              </p>

              <p className="text-lg text-foreground/80 mb-6">
                Our philosophy centers on three pillars: excellence in every cup, carefully sourced ingredients, and
                genuine care for our guests. Every member of our team shares a passion for the art and science of
                coffee, tea, and hospitality.
              </p>

              <p className="text-lg text-foreground/80">
                From our signature cappuccinos to our meticulously prepared breakfast dishes, each item on our menu
                reflects our commitment to quality and our respect for traditional café culture combined with modern
                innovation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-serif font-bold text-primary text-center mb-12"
            >
              Our Values
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Award,
                  title: "Quality Excellence",
                  description:
                    "We never compromise on quality. Premium ingredients, expert preparation, and attention to detail define everything we do.",
                },
                {
                  icon: Users,
                  title: "Genuine Hospitality",
                  description:
                    "Every guest deserves exceptional service and a warm welcome. We build relationships, one conversation at a time.",
                },
                {
                  icon: Leaf,
                  title: "Sustainability",
                  description:
                    "We're committed to responsible sourcing and environmentally conscious practices in everything we do.",
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <motion.div whileHover={{ scale: 1.1 }} className="flex justify-center mb-4">
                    <value.icon size={48} className="text-accent" />
                  </motion.div>
                  <h3 className="font-serif font-bold text-xl text-primary mb-3">{value.title}</h3>
                  <p className="text-foreground/80">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
